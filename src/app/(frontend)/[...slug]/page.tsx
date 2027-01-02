import {
  AsaasCatchAllPage,
  asaasCatchAllGenerateMetadata as generateMetadata,
  type AsaasCatchAllPageProps,
} from '@bunyaan/asaas/views'
import { customBlockComponents } from '@/blocks/components'

export const dynamic = 'force-dynamic'

export default function DynamicPage(props: AsaasCatchAllPageProps) {
  return <AsaasCatchAllPage {...props} components={customBlockComponents} />
}

export { generateMetadata }
