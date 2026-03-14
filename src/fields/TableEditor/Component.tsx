import { cn } from '@/utilities/ui'
import React from 'react'
import RichText from '@/components/RichText'
import type { TableBlock as TableBlockProps } from '@/payload-types'

type Props = {
  className?: string
} & TableBlockProps

export const TableBlock: React.FC<Props> = ({ className, tableData, id }) => {
  return (
    <div key={id} className="container my-16">
      {JSON.stringify(tableData)}
    </div>
    // <div className={cn('mx-auto my-8 w-full', className)}>
    //   <div
    //     className={cn('border py-3 px-6 flex items-center rounded', {
    //       'border-border bg-card': style === 'info',
    //       'border-error bg-error/30': style === 'error',
    //       'border-success bg-success/30': style === 'success',
    //       'border-warning bg-warning/30': style === 'warning',
    //     })}
    //   >
    //     <RichText data={content} enableGutter={false} enableProse={false} />
    //   </div>
    // </div>
  )
}
