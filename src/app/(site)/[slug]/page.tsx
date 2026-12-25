// The plain pages: About and Privacy (and any page an editor adds), one page file for all. The part of
// the address after the slash (the slug, for example "about") picks the record in the Pages collection;
// editors write the text in /admin. An address with no page behind it shows the "not found" page.
// Contact has its own page file (contact/page.tsx), because it also shows the e-mail address and place.
import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { PlainPage } from '@/components/site/PlainPage'
import { findPage, pageMetadata } from '@/lib/pages'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return pageMetadata(await findPage((await params).slug))
}

export default async function PlainPageRoute({ params }: Props) {
  const { slug } = await params
  // The home page's record is shown at "/", so "/home" would be a second copy of the same page. A
  // permanent redirect sends anyone who types or bookmarks /home to the one real address instead.
  if (slug === 'home') permanentRedirect('/')
  const page = await findPage(slug)
  if (!page) notFound()

  if (slug === 'about') {
    return (
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-start lg:px-8">
        <div>
          <PlainPage page={page} />
        </div>
        <div className="lg:sticky lg:top-8 lg:pt-4">
          <img
            src="/api/media/file/tennis-court.jpg"
            alt="Aerial view of a tennis player holding a racket on a green court, casting a long shadow across the white lines in dramatic sunlight and shadow."
            className="aspect-[3/4] w-full max-w-sm justify-self-center rounded-panel object-cover lg:justify-self-end"
          />
        </div>
      </div>
    )
  }

  return <PlainPage page={page} />
}