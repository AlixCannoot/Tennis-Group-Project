import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { cache } from 'react'
import { PageTitle } from '@/components/site/PageTitle'
import config from '@/payload.config'

export const dynamic = 'force-dynamic'

type Props = { params: Promise<{ slug: string }> }

const findEquipment = cache(async (slug: string) => {
  const payload = await getPayload({ config })
  const found = await payload.find({
    collection: 'equipment',
    where: { slug: { equals: slug } },
    depth: 1,
    limit: 1,
    joins: { rooms: { limit: 100 } },
  })
  return found.docs[0]
})

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const equipment = await findEquipment((await params).slug)
  return equipment ? { title: equipment.name } : {}
}

export default async function EquipmentPage({ params }: Props) {
  const { slug } = await params
  const equipment = await findEquipment(slug)
  if (!equipment) notFound()

  const courts = (equipment.rooms?.docs ?? []).filter(
    (court) => typeof court === 'object',
  )

  const nameLower = equipment.name.toLowerCase()
  const image =
    nameLower.includes('ball')
      ? {
          src: '/api/media/file/tennis-ball.jpg',
          alt: 'Close-up of a yellow tennis ball resting on a green tennis court next to a black net.',
        }
      : nameLower.includes('racket')
        ? {
            src: '/api/media/file/tennis-rackets.jpeg',
            alt: 'Two tennis rackets and four yellow tennis balls lying on the white lines of a sunlit red clay court.',
          }
        : null

return (
    <div className="grid gap-block pb-6">
      <PageTitle title={equipment.name} intro={equipment.description} />

      <div className="grid gap-8 px-6 sm:px-10 lg:grid-cols-2 lg:items-start lg:px-14">
        <section aria-labelledby="courts" className="grid gap-3">
          <h2 id="courts" className="text-2xl">
            {courts.length === 0
              ? 'No tennis court has this equipment yet'
              : `Tennis courts with ${equipment.name}`}
          </h2>

          <ul className="grid gap-1">
            {courts.map((court) => (
              <li key={court.id}>
                <Link href={`/courts/${court.slug}`}>{court.name}</Link>
              </li>
            ))}
          </ul>
        </section>

        {image && (
          <img
            src={image.src}
            alt={image.alt}
            className="aspect-[16/9] w-full max-w-md justify-self-start rounded-panel object-cover lg:justify-self-end"
          />
        )}
      </div>
    </div>
  )
}