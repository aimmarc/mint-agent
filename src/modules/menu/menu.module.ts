import { Module } from "mini-nestjs";
import { MenuService } from "./menu.service";

@Module({
  providers: [MenuService],
  exports: [MenuService],
})
export class MenuModule {}
