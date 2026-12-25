import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';

import { Observable, tap } from 'rxjs';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
    intercept(
        context: ExecutionContext,
        next: CallHandler,
    ): Observable<any> {

        const request = context.switchToHttp().getRequest();

        console.log('Before request');
        console.log(request.method, request.url);

        const startTime = Date.now();

        return next.handle().pipe(
            tap(() => {
                const duration = Date.now() - startTime;

                console.log('After request');
                console.log('Status:', context.switchToHttp().getResponse().statusCode);
                console.log('Duration:', `${duration}ms`);
            }),
        );
    }
}