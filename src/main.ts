import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';

platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.log(err));

window.addEventListener('load', () => {
  const splash = document.getElementById('epic-splash');
  if (splash) {
    setTimeout(() => {
      splash.style.display = 'none';
    }, 2500);
  }
});