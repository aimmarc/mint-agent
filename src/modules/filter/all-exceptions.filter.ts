import { Context } from "koa";
import { HttpError } from "mini-nestjs";
import { Catch } from "mini-nestjs";

@Catch()
export class AllExceptionsFilter {
  catch(exception: unknown, ctx: Context): void {
    if (exception instanceof HttpError) {
      ctx.status = exception.status;
      ctx.body = { code: exception.status, message: exception.message };
      return;
    }
    console.error("[unhandled]", exception); // 未知异常：不向客户端泄漏内部细节
    ctx.status = 500;
    ctx.body = { code: 500, message: "Internal Server Error" };
  }
}
