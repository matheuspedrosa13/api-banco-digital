import { useState } from 'react'
import { api } from '../api'
import { Card, ResBox } from '../components/UI'
import { Toast, useToast } from '../components/Toast'

export default function Contas() {
  const [form, setForm] = useState({ titular: '', cpf: '', tipo: 'CORRENTE' })
  const [busca, setBusca] = useState('')
  const [resAbrir, setResAbrir] = useState('')
  const [resBusca, setResBusca] = useState('')
  const { toast, show } = useToast()

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const criarConta = async () => {
    const r = await api.criar(form)
    setResAbrir(JSON.stringify(r.data, null, 2))
    r.ok ? show(`Conta aberta! Nº ${r.data.numeroConta}`) : show(r.data.mensagem || 'Erro', 'err')
  }

  const buscarConta = async () => {
    const r = await api.buscar(busca)
    setResBusca(JSON.stringify(r.data, null, 2))
  }

  return (
    <div className="grid-2">
      <Toast toast={toast} />
      <Card title="Abrir Nova Conta" icon="✨">
        <div className="form-group">
          <label className="fl">Nome completo</label>
          <input value={form.titular} onChange={set('titular')} placeholder="Ex: Maria Silva" />
        </div>
        <div className="form-group">
          <label className="fl">CPF (somente números)</label>
          <input value={form.cpf} onChange={set('cpf')} placeholder="00000000000" maxLength={11} />
        </div>
        <div className="form-group">
          <label className="fl">Tipo de conta</label>
          <select value={form.tipo} onChange={set('tipo')}>
            <option value="CORRENTE">Conta Corrente</option>
            <option value="POUPANCA">Poupança</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={criarConta}>✦ Abrir Conta</button>
        <ResBox>{resAbrir}</ResBox>
      </Card>

      <Card title="Consultar Conta" icon="🔍">
        <div className="form-group">
          <label className="fl">Número da conta</label>
          <input value={busca} onChange={e => setBusca(e.target.value)} placeholder="Ex: 00385291" />
        </div>
        <button className="btn btn-ghost" onClick={buscarConta}>Consultar</button>
        <ResBox>{resBusca}</ResBox>
      </Card>
    </div>
  )
}
