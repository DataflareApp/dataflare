import { memo } from 'react'
import { Popover, popoverSize, ViewSqlButton } from '../../../ui'
import { SqlPreview } from '../sql-preview'

interface Props {
    sql: string
}

export const Preview = memo(({ sql }: Props) => {
    return (
        <Popover trigger={<ViewSqlButton />}>
            <SqlPreview className='px-4 py-2' format value={sql} style={popoverSize} />
        </Popover>
    )
})
