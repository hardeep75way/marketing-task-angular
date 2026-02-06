import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'apiStatus',
})
export class ApiStatusPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return null;
  }

}
