import { Pipe, PipeTransform } from '@angular/core';

/**
 * SafeJson Pipe
 * Safely converts objects to formatted JSON strings for debugging
 */
@Pipe({
  name: 'safeJson',
})
export class SafeJsonPipe implements PipeTransform {

  transform(value: unknown): string {
    try {
      return JSON.stringify(value, null, 2);
    } catch (error) {
      return 'Error serializing to JSON';
    }
  }

}
