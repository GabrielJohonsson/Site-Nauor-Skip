import pb from '@/lib/pocketbase/client'

export type ContactMessageInput = {
  name: string
  email: string
  company?: string
  subject: string
  message: string
}

export async function createContactMessage(input: ContactMessageInput) {
  return pb.collection('contact_messages').create(input)
}
