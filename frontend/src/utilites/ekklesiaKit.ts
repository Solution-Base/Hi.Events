import type {Event} from "../types.ts";

export const ekklesiaKitUrl = (siteUrl: string, event: Pick<Event, 'id' | 'slug'>): string =>
    `${siteUrl.replace(/\/+$/, '')}/acara/${event.id}/${event.slug}/kit`;
