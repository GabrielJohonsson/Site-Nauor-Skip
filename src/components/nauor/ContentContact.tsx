import { FormEvent, useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BookOpen,
  FileChartColumn,
  Lightbulb,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import { createContactMessage } from '@/services/contactMessages'
import { BrandLogo, nauorSymbol } from './Brand'
import { solutionSubjects } from './Solutions'

const contentCards = [
  {
    label: 'Insights',
    title: 'Clareza para decisões em cenários complexos.',
    excerpt: 'Reflexões práticas sobre processos, gestão, tecnologia e o futuro da operação.',
    icon: Lightbulb,
  },
  {
    label: 'Guias',
    title: 'Conhecimento que ajuda a organizar e avançar.',
    excerpt: 'Materiais para transformar desafios operacionais em caminhos mais claros.',
    icon: BookOpen,
  },
  {
    label: 'Estudos de caso',
    title: 'Da complexidade ao resultado, na prática.',
    excerpt: 'Histórias sobre estrutura, conexão e inteligência aplicadas à operação.',
    icon: FileChartColumn,
  },
]

export function ContentSection() {
  return (
    <section id="conteudos" className="relative overflow-hidden bg-white py-24 lg:py-32">
      <div className="section-shell">
        <div className="reveal flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow-line">CONTEÚDOS</p>
            <h2 className="section-title mt-6 text-[#17211C]">Conhecimento para navegar melhor.</h2>
          </div>
          <span className="w-fit rounded-full border border-[#2E9E6B]/25 bg-[#EAF7F1] px-4 py-2 text-xs font-semibold text-[#237D53]">
            Em breve
          </span>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {contentCards.map(({ label, title, excerpt, icon: Icon }, index) => (
            <article
              key={label}
              className="reveal overflow-hidden rounded-3xl border border-[#DDE5E0] bg-[#F8FAF8] transition hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(6,40,30,0.1)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="content-cover relative h-48 overflow-hidden p-7">
                <div className="absolute -right-12 -top-12 h-40 w-40 rotate-45 rounded-3xl border border-[#7EE0B8]/25" />
                <div className="absolute -bottom-16 left-[30%] h-40 w-40 rotate-45 rounded-3xl border border-[#7EE0B8]/20" />
                <div className="technical-grid absolute inset-0 opacity-25" />
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-white/10 text-[#7EE0B8] backdrop-blur">
                  <Icon className="h-6 w-6" />
                </span>
                <span className="absolute bottom-6 left-7 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B9CFC5]">
                  {label}
                </span>
              </div>
              <div className="p-7">
                <h3 className="text-xl font-bold leading-snug tracking-[-0.025em] text-[#17211C]">
                  {title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#5C6B63]">{excerpt}</p>
                <span className="mt-7 inline-flex items-center gap-2 text-xs font-semibold text-[#7A8981]">
                  Em breve <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCallSection() {
  return (
    <section
      id="chamada"
      className="relative overflow-hidden bg-[#031d16] py-20 text-center lg:py-28"
    >
      <div className="hero-sky absolute inset-0 opacity-80" />
      <div className="technical-grid absolute inset-0 opacity-20" />
      <div className="absolute left-1/2 top-full h-[500px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0E8A58]/20 blur-[120px]" />
      <div className="reveal relative mx-auto max-w-4xl px-5 sm:px-8">
        <div className="flex items-center justify-center gap-3">
          <span className="h-px w-9 bg-[#42D392]" />
          <p className="text-[10.5px] font-semibold uppercase tracking-[0.24em] text-[#42D392]">
            PRÓXIMO PASSO
          </p>
          <span className="h-px w-9 bg-[#42D392]" />
        </div>
        <h2 className="mt-6 text-balance text-[clamp(2.3rem,4.5vw,4.2rem)] font-bold leading-[1.08] tracking-[-0.045em] text-white">
          Sua operação mostra o que você precisa saber?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[16px] leading-relaxed text-[#A4C2B4]">
          A NAUOR transforma processos, informações e tecnologia em clareza, controle e direção.
        </p>
        <button
          type="button"
          onClick={() => document.querySelector('#contato')?.scrollIntoView({ behavior: 'smooth' })}
          className="primary-cta mx-auto mt-8"
        >
          Falar com a NAUOR <span>→</span>
        </button>
        <p className="mt-10 text-[16px] font-semibold text-white/90">
          Agora eu sei o que está acontecendo e sei o que preciso fazer.
        </p>
      </div>
    </section>
  )
}

type FormValues = {
  name: string
  email: string
  company: string
  subject: string
  message: string
}

type FormErrors = Partial<Record<keyof FormValues, string>>

const initialForm: FormValues = {
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.name.trim().length < 2) errors.name = 'Informe seu nome com pelo menos 2 caracteres.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = 'Informe um e-mail válido.'
  if (!values.subject) errors.subject = 'Selecione um assunto.'
  if (values.message.trim().length < 10)
    errors.message = 'Escreva uma mensagem com pelo menos 10 caracteres.'
  return errors
}

export function ContactSection() {
  const { toast } = useToast()
  const [form, setForm] = useState<FormValues>(initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    const setSubject = (event: Event) => {
      const subject = (event as CustomEvent<string>).detail
      setForm((current) => ({ ...current, subject }))
      setErrors((current) => ({ ...current, subject: undefined }))
    }
    window.addEventListener('nauor:subject', setSubject)
    return () => window.removeEventListener('nauor:subject', setSubject)
  }, [])

  const setValue = (field: keyof FormValues, value: string) => {
    setForm((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
  }

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    setSubmitting(true)
    try {
      await createContactMessage({
        name: form.name.trim(),
        email: form.email.trim(),
        company: form.company.trim(),
        subject: form.subject,
        message: form.message.trim(),
      })
      setSuccess(true)
    } catch {
      toast({
        variant: 'destructive',
        title: 'Não foi possível enviar sua mensagem.',
        description: 'Tente novamente em instantes.',
      })
    } finally {
      setSubmitting(false)
    }
  }

  const fieldClass = (field: keyof FormValues) =>
    `form-field ${errors[field] ? 'border-[#B85C4E] focus:border-[#B85C4E]' : ''}`

  return (
    <section id="contato" className="relative overflow-hidden bg-[#F4F6F4] py-24 lg:py-32">
      <div className="technical-grid-light absolute inset-0 opacity-45" />
      <div className="section-shell relative grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="reveal lg:sticky lg:top-28">
          <p className="eyebrow-line">CONTATO</p>
          <h2 className="section-title mt-6 max-w-xl text-[#17211C]">
            Vamos trazer <span className="text-[#2E9E6B]">direção</span> para o seu desafio?
          </h2>
          <p className="section-copy mt-6 max-w-lg">
            Conte o que está acontecendo. A conversa começa pelo processo real.
          </p>
          <a
            href="mailto:contato@naurflow.com.br"
            className="mt-8 inline-flex items-center gap-3 text-sm font-semibold text-[#176B48] hover:text-[#2E9E6B]"
          >
            <span className="grid h-10 w-10 place-items-center rounded-full bg-white shadow-sm">
              <Mail className="h-4 w-4" />
            </span>
            contato@naurflow.com.br
          </a>
          <div className="mt-12 hidden w-fit rounded-3xl bg-[#031d16] px-8 py-8 shadow-xl sm:block">
            <BrandLogo orientation="vertical" showTagline />
          </div>
        </div>

        <div
          className="reveal rounded-[2rem] border border-[#D9E2DD] bg-white p-6 shadow-[0_24px_70px_rgba(6,40,30,0.1)] sm:p-10"
          style={{ transitionDelay: '120ms' }}
        >
          {success ? (
            <div
              className="flex min-h-[530px] flex-col items-center justify-center text-center"
              role="status"
            >
              <img
                src={nauorSymbol}
                alt="Símbolo NAUOR"
                className="success-symbol h-28 w-28 object-contain"
              />
              <Sparkles className="mt-8 h-6 w-6 text-[#2E9E6B]" />
              <h3 className="mt-5 text-2xl font-bold text-[#17211C]">
                Mensagem enviada. Retornaremos em breve.
              </h3>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5C6B63]">
                Obrigado por iniciar esta conversa com a NAUOR.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm(initialForm)
                  setSuccess(false)
                }}
                className="mt-8 text-sm font-semibold text-[#237D53]"
              >
                Enviar outra mensagem
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="grid gap-6 sm:grid-cols-2">
                <label className="block">
                  <span className="form-label">Nome</span>
                  <input
                    className={fieldClass('name')}
                    value={form.name}
                    onChange={(event) => setValue('name', event.target.value)}
                    placeholder="Seu nome"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="form-error">{errors.name}</span>}
                </label>
                <label className="block">
                  <span className="form-label">E-mail</span>
                  <input
                    type="email"
                    className={fieldClass('email')}
                    value={form.email}
                    onChange={(event) => setValue('email', event.target.value)}
                    placeholder="voce@empresa.com.br"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="form-error">{errors.email}</span>}
                </label>
                <label className="block">
                  <span className="form-label">
                    Empresa <em>(opcional)</em>
                  </span>
                  <input
                    className={fieldClass('company')}
                    value={form.company}
                    onChange={(event) => setValue('company', event.target.value)}
                    placeholder="Nome da empresa"
                    autoComplete="organization"
                  />
                </label>
                <label className="block">
                  <span className="form-label">Assunto</span>
                  <select
                    className={fieldClass('subject')}
                    value={form.subject}
                    onChange={(event) => setValue('subject', event.target.value)}
                    aria-invalid={Boolean(errors.subject)}
                  >
                    <option value="">Selecione</option>
                    {solutionSubjects.map((subject) => (
                      <option key={subject} value={subject}>
                        {subject}
                      </option>
                    ))}
                    <option value="Outro">Outro</option>
                  </select>
                  {errors.subject && <span className="form-error">{errors.subject}</span>}
                </label>
              </div>
              <label className="mt-6 block">
                <span className="form-label">Mensagem</span>
                <textarea
                  className={`${fieldClass('message')} min-h-40 resize-y`}
                  value={form.message}
                  onChange={(event) => setValue('message', event.target.value)}
                  placeholder="Conte um pouco sobre o seu desafio"
                  aria-invalid={Boolean(errors.message)}
                />
                {errors.message && <span className="form-error">{errors.message}</span>}
              </label>
              <button
                type="submit"
                disabled={submitting}
                className="primary-cta mt-7 w-full justify-center disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" /> Enviando...
                  </>
                ) : (
                  <>
                    Enviar mensagem <Send className="h-4 w-4" />
                  </>
                )}
              </button>
              <p className="mt-5 text-xs leading-relaxed text-[#718078]">
                Ao enviar, você autoriza a NAUOR a entrar em contato sobre esta solicitação.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
