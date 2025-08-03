export default function TransactionLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div>
      <h1 className="text-2xl font-bold">POS Kita</h1>
      {children}
    </div>
  )
}
