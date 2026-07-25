import { Logger } from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { MessageDto } from './dto/message.dto';

interface ChatUser {
  socketId: string;
  username: string;
}

// настройка, здесь я указал чтобы все могли стучаться к нашему вебсокет серверу
@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class ChatGateway implements OnGatewayConnection, OnGatewayDisconnect {
  // создается наш вебсокет сервер
  @WebSocketServer()
  server: Server;

  // логгер нужен, чтобы видеть в терминале сообщения
  private logger = new Logger('ChatGateway');
  // здесь список юзеров подключенных
  private connectedUsers: ChatUser[] = [];

  // когда кто-то подключился к вебсокету мы в терминале выводим сообщение
  handleConnection(client: Socket) {
    this.logger.log(`Клиент подключился ${client.id}`);
  }

  // когда кто-то отключился от сервера
  handleDisconnect(client: Socket) {
    // поиск юзера, если такой есть
    const user = this.connectedUsers.find((u) => u.socketId === client.id);
    // убираем из массива подключенных юзеров
    this.connectedUsers = this.connectedUsers.filter(
      (u) => u.socketId !== client.id,
    );

    // если юзер нашелся, то кидаем всем подписанным на события сообщения
    if (user) {
      // те кто подписан на событие systemMessage кидаем сообщение `${user.username} покинул чат`
      this.server.emit('systemMessage', `${user.username} покинул чат`);
      // те кто подписан на событие usersList кидаем сообщение со списком активных юзеров
      this.server.emit(
        'usersList',
        this.connectedUsers.map((u) => u.username),
      );
    }
    // просто в терминале выводим кто отключился
    this.logger.log(`Клиент отключился ${client.id}`);
  }

  // сервер слушает когда юзер отправляет событие join с сообщением каким то
  @SubscribeMessage('join')
  handleJoin(
    @MessageBody() username: string,
    @ConnectedSocket() client: Socket,
  ) {
    // в данном случае в message нам приходит имя юзера и мы его добавляем в массив подключенных юзеров
    this.connectedUsers.push({ socketId: client.id, username });

    // уведомляем всех подключенных что у нас +1 юзер
    this.server.emit('systemMessage', `${username} зашел в чат`);
    this.server.emit(
      'usersList',
      this.connectedUsers.map((u) => u.username),
    );

    return { status: 'ok', username };
  }

  // обработчик для message (когда кто-то отправляет сообщение)
  @SubscribeMessage('message')
  handleMessage(@MessageBody() data: MessageDto) {
    // отправляем всем это сообщение
    this.server.emit('message', {
      user: data.user,
      text: data.text,
      timestamp: new Date().toLocaleTimeString(),
    });
  }

  // обработчик для typing (когда кто-то "пишет")
  @SubscribeMessage('typing')
  handleTyping(
    @MessageBody() username: string,
    @ConnectedSocket() client: Socket,
  ) {
    // уведомляем всех об этом
    client.broadcast.emit('userTyping', username);
  }
}

// emit - отправляет сообщение
// logger.log - в консоли выводит сообщение
