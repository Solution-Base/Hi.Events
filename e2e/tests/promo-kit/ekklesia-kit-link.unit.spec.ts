import { expect, test } from '@playwright/test';
import { ekklesiaKitUrl } from '../../../frontend/src/utilites/ekklesiaKit';

test('the kit of an event is on the Ekklesia site, with or without slashes at the end of its address', () => {
  for (const siteUrl of ['https://ekklesia.web.id', 'https://ekklesia.web.id/', 'https://ekklesia.web.id///']) {
    expect(ekklesiaKitUrl(siteUrl, { id: 11, slug: 'konser-natal' }), siteUrl).toBe('https://ekklesia.web.id/acara/11/konser-natal/kit');
  }
});
