import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

@Component({
  selector: 'app-home-page',
  imports: [],
  templateUrl: './homePage.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage { 
  counter = 0;
  counterSignal = signal(0);

  constructor() {
    setInterval(() => 
    {
      console.log("*");
      this.counterSignal.update((v) => v +1)
    }, 1000
  );
  }

  changeValude (value: number)
  {
    this.counter +=value;
    this.counterSignal.update((current) => current + value)
  }

  resetValude (value: number)
  {
     this.counter =value;
     this.counterSignal.set(value);
  }

}
