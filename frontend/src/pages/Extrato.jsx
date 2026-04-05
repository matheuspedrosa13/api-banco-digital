import { useState } from 'react'
import { api } from '../api'
import { Card } from '../components/UI'

const TIPO_ICONS = { DEPOSITO: '💚', SAQUE: '🔴', TRANSFERENCIA: '🔵', PIX: '⚡' }
const TIPO_CLS = { DEPOSITO: 'dep', SAQUE: 'saq', TRANSFERENCIA: 'trf', PIX: 'trf' }

export default function Extrato() {
  const [conta, setConta] = useState('')
  const [txs, setTxs] = useState(null)
  const [error, setError] = useState('')

  const buscar = async () => {
    setError(''); setTxs(null)
    const r = await api.extrato(conta)
    if (r.ok) setTxs(r.data)
    else setError(r.data.mensagem || 'Conta não encontrada')
  }

  return (
    <div style={{ maxWidth: 640 }}>
      <Card title="Extrato da Conta" icon="📋">
        <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
          <input value={conta} onChange={e => setConta(e.target.value)} placeholder="Número da conta" style={{ flex: 1 }}
            onKeyDown={e => e.key === 'Enter' && buscar()} />
          <button className="btn btn-primary btn-sm" onClick={buscar}>Ver Extrato</button>
        </div>

        {error && <p style={{ color: 'var(--red)', fontSize: '.85rem' }}>{error}</p>}

        {txs !== null && txs.length === 0 && (
          <p style={{ color: 'var(--muted)', fontSize: '.85rem' }}>Nenhuma transação encontrada.</p>
        )}

        {txs && txs.length > 0 && (
          <div className="tx-list">
            {txs.map(t => (
              <div className="tx-item" key={t.id}>
                <div className={`tx-icon ${TIPO_CLS[t.tipo] || 'trf'}`}>{TIPO_ICONS[t.tipo] || '💱'}</div>
                <div className="tx-info">
                  <div className="tx-type">{t.tipo}{t.descricao ? ` — ${t.descricao}` : ''}</div>
                  <div className="tx-date">{new Date(t.realizadaEm).toLocaleString('pt-BR')}</div>
                </div>
                <div className={`tx-valor ${t.tipo === 'DEPOSITO' ? 'pos' : 'neg'}`}>
                  {t.tipo === 'DEPOSITO' ? '+' : '−'} R$ {Number(t.valor).toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
