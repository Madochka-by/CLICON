import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'countDown',
  pure: false,
})
export class CountDownPipe implements PipeTransform {
  transform(totalSeconds: number): string {
    if (totalSeconds == null || totalSeconds < 0)
      return `${0}d : ${0}h : ${0}m : ${0}s`;

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
  }
}
