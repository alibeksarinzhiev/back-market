import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { multerConfig } from './multer.config';
import { FilesController } from './files.controller';

@Module({
  imports: [MulterModule.register(multerConfig)],
  controllers: [FilesController],
})
export class FilesModule {}
