export default function PageHeader({ title, intro, field }: { title: string; intro: string; field: string }) {
  return (
    <header className="page-gutter pb-10 pt-32 sm:pb-14 sm:pt-44" style={{ backgroundColor: field }}>
      <h1 className="wordmark text-balance text-[clamp(2.75rem,8.5vw,8.5rem)]">{title}</h1>
      <p className="mt-6 max-w-[34rem] text-lg font-medium leading-snug sm:text-2xl">{intro}</p>
    </header>
  )
}
