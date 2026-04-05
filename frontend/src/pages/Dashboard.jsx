import { useEffect, useState } from 'react'
import { api } from '../api'
import { StatCard, Card, Badge } from '../components/UI'
import { Toast, useToast } from '../components/Toast'

export default function Dashboard() {
  const [contas, setContas] = useState([])
  const { toast, show } = useToast()

  const load = async () => {
    const { data } = await api.listar()
    if (Array.isArray(data)) setContas(data)
  }

  useEffect(() => { load(); const t = setInterval(load, 8000); return () => clearInterval(t) }, [])

  const vol = contas.reduce((s, c) => s + Number(c.saldo), 0)
  const correntes = contas.filter(c => c.tipo === 'CORRENTE').length
  const poupancas = contas.filter(c => c.tipo === 'POUPANCA').length

  return (
    <div>
      <Toast toast={toast} />
      <div className="stats">
        <StatCard label="Total de Contas" value={contas.length} sub="contas ativas" icon="💳" accent="var(--blue)" />
        <StatCard label="Volume Total" value={`R$${vol.toLocaleString('pt-BR', { minimumFractionDigits: 0 })}`} sub="saldo agregado" icon="💰" accent="var(--green)" />
        <StatCard label="Correntes" value={correntes} sub="contas correntes" icon="🏦" accent="var(--cyan)" />
        <StatCard label="Poupanças" value={poupancas} sub="contas poupança" icon="🪙" accent="var(--yellow)" />
      </div>

      <Card title="Todas as Contas" icon="💳">
        {contas.length === 0 ? (
          <p className="empty-msg">Nenhuma conta cadastrada. Crie uma em <strong>Contas</strong>.</p>
        ) : (
          <div className="account-grid">
            {contas.map(c => (
              <div className="account-card" key={c.id}>
                <div className="ac-num">{c.numeroConta}</div>
                <div className="ac-name">{c.titular}</div>
                <div className="ac-saldo">R$ {Number(c.saldo).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</div>
                <div className="ac-badges">
                  <Badge type="blue">{c.tipo}</Badge>
                  <Badge type={c.status === 'ATIVA' ? 'green' : 'red'}>{c.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
