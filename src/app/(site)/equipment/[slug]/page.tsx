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
  const equipment = await findEquipment((await params).slug)
  if (!equipment) notFound()

  const courts = (equipment.rooms?.docs ?? []).filter(
    (court) => typeof court === 'object',
  )

  return (
<div className="grid gap-block pb-6">
<PageTitle title={equipment.name} intro={equipment.description} />

      <section aria-labelledby="courts" className="grid gap-3 px-6 sm:px-10 lg:px-14">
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
</div>
  )
}