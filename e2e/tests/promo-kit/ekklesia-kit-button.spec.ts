import { test, expect } from '../../fixtures';
import { createDraftEventWithTicket } from '../../api/factory';

test('an event links to its promo kit on the Ekklesia site once it is live', async ({ authedPage, api, account }) => {
  const event = await createDraftEventWithTicket(api, account.organizerId);
  const button = authedPage.getByTestId('ekklesia-kit-open-button');

  await authedPage.goto(`/manage/event/${event.eventId}/dashboard`);
  await expect(authedPage.getByTestId('ekklesia-check-in-open-button')).toBeVisible();
  await expect(button).toHaveCount(0);

  await api.publishEvent(event.eventId);
  await authedPage.reload();

  await expect(button).toHaveAttribute('href', new RegExp(`^https://ekklesia\\.example\\.test/acara/${event.eventId}/[a-z0-9-]+/kit$`));
});
