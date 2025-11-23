import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx      = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request  = ctx.getRequest<Request>();

    // Default fallback
    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message    = 'Internal server error';
    let errorType  = 'Error';

    /**
     * 1) If it's a Nest HttpException (thrown by API Gateway)
     */
    if (exception instanceof HttpException) {
      const res = exception.getResponse();
      statusCode = exception.getStatus();
      message    = (res as any).message;
      errorType  = (res as any).error || exception.name;
    }

    /**
     * 2) Errors thrown from Microservices (err.error)
     */
    else if (exception?.statusCode) {
      statusCode = exception.statusCode;
      message    = exception.message;
      errorType  = exception.error || 'RpcException';
    }

    /**
     * 3) Unknown errors (programming errors)
     */
    else {
      message    = exception?.message || message;
      errorType  = exception?.name || errorType;
    }

    const unifiedError = {
      statusCode,
      message,
      error: errorType,
    };

    return response.status(statusCode).json(unifiedError);
  }
}
