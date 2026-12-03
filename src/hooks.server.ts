import type { Handle } from '@sveltejs/kit/hooks'
import { cms } from '#lib/server/cms.ts'
import { PREVIEW_COOKIE } from '#lib/server/preview.ts'

export const handle: Handle = async ({ event, resolve }) => {
  // A ?preview= token works on its own, so the preview needs no cookie inside the editor's frame.
  const token = event.url.pathname.startsWith('/api/') ? null : event.url.searchParams.get('preview')
  const { valid } = await cms.checkPreview(token ?? event.cookies.get(PREVIEW_COOKIE))
  event.locals.preview = valid
  return resolve(event)
}
