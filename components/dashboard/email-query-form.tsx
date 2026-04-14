'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'

const emailSchema = z.object({
  email: z.string().email('올바른 이메일을 입력해주세요').toLowerCase(),
})

type EmailInput = z.infer<typeof emailSchema>

// 발행자 이메일 입력 후 견적서 목록 페이지로 이동하는 폼
export function EmailQueryForm() {
  const router = useRouter()
  const form = useForm<EmailInput>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: '' },
  })

  function onSubmit(data: EmailInput) {
    router.push(`/invoices?email=${encodeURIComponent(data.email)}`)
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>발행자 이메일</FormLabel>
              <FormControl>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  autoComplete="email"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          type="submit"
          className="w-full"
          disabled={!form.formState.isValid && form.formState.isDirty}
        >
          견적서 조회
        </Button>
      </form>
    </Form>
  )
}