import {
  Controller,
  Get,
  MaxFileSizeValidator,
  NotFoundException,
  Param,
  ParseFilePipe,
  Post,
  Res,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import type { Response } from 'express';
import { createReadStream, existsSync } from 'fs';
import { join, normalize } from 'path';

@Controller('files')
export class FilesController {
  private readonly uploadDir = join(process.cwd(), 'uploads');

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [new MaxFileSizeValidator({ maxSize: 5 * 1024 * 1024 })],
      }),
    )
    file: Express.Multer.File,
  ) {
    console.log(file);
    return file;
  }

  @Get(':filename')
  getFile(@Param('filename') filename: string, @Res() res: Response) {
    const safeName = normalize(filename).replace(/^(\.\.(\/|\\|$))+/, '');
    const filePath = join(this.uploadDir, safeName);

    if (!filePath.startsWith(this.uploadDir) || !existsSync(filePath)) {
      throw new NotFoundException('Файл не найден');
    }

    const stream = createReadStream(filePath);
    stream.pipe(res);
  }
}
