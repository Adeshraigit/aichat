'use client'

import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { useState } from 'react'

export function ChatInput() {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    console.log('Send:', input)
    setInput('')
  }

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4">
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 rounded-xl border border-border bg-background p-3 shadow-lg"
      >
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={1}
          placeholder="Type your message..."
          className="flex-1 resize-none border-none bg-transparent p-0 text-sm focus-visible:ring-0 focus-visible:ring-offset-0"
        />
        <Button type="submit" className="rounded-xl px-4">
          Send
        </Button>
      </form>
    </div>
  )
}
