import { useState } from 'react'
import { api } from '../api'
import { Card, ResBox } from '../components/UI'
import { Toast, useToast } from '../components/Toast'

export default function Operacoes() {
  const [opMode, setOpMode] = useState('dep')
  const [opConta, setOpConta] = useState('')
  const [opValor, setOpValor] = useState('')
  const [opDesc, setOpDesc] = useState('')
  const [resOp, setResOp] = useState('')

  const [tfOrigem, setTfOrigem] = useState('')
  const [tfDestino, setTfDestino] = useState('')
  const [tfValor, setTfValor] = useState('')
  const [tfDesc, setTfDesc] = useState('')
  const [resTf, setResTf] = useState('')

  const { toast, show } = useToast()

  const fazerOp = async () => {
    const fn = opMode === 'dep' ? api.depositar : api.sacar
    const r = await fn(opConta, { valor: parseFloat(opValor), descricao: opDesc || (opMode === 'dep' ? 'Depósito' : 'Saque') })
    setResOp(JSON.stringify(r.data, null, 2))
    r.ok ? show(`${opMode === 'dep' ? 'Depósito' : 'Saque'} realizado!`) : show(r.data.mensagem || 'Erro', 'err')
  }

  const transferir = async () => {
    const r = await api.transferir(tfOrigem, { contaDestino: tfDestino, valor: parseFloat(tfValor), descricao: tfDesc || 'Transferência' })
    setResTf(JSON.stringify(r.data, null, 2))
    r.ok ? show('Transferência realizada!') : show(r.data.mensagem || 'Erro', 'err')
  }

  return (
    <div className="grid-2">
      <Toast toast={toast} />
      <Card title="Depósito / Saque" icon="↕️">
        <div className="op-tabs">
          <button className={`op-tab ${opMode === 'dep' ? 'active' : ''}`} onClick={() => setOpMode('dep')}>Depósito</button>
          <button className={`op-tab ${opMode === 'saq' ? 'active' : ''}`} onClick={() => setOpMode('saq')}>Saque</button>
        </div>
        <div className="form-group">
          <label className="fl">Número da conta</label>
          <input value={opConta} onChange={e => setOpConta(e.target.value)} placeholder="Número da conta" />
        </div>
        <div className="form-group">
          <label className="fl">Valor (R$)</label>
          <input type="number" step="0.01" value={opValor} onChange={e => setOpValor(e.target.value)} placeholder="0,00" />
        </div>
        <div className="form-group">
          <label className="fl">Descrição</label>
          <input value={opDesc} onChange={e => setOpDesc(e.target.value)} placeholder="Opcional" />
        </div>
        <button className={`btn ${opMode === 'dep' ? 'btn-success' : 'btn-danger'}`} onClick={fazerOp}>
          {opMode === 'dep' ? 'Depositar' : 'Sacar'}
        </button>
        <ResBox>{resOp}</ResBox>
      </Card>

      <Card title="Transferência" icon="🔄">
        <div className="form-group"><label className="fl">Conta de origem</label>
          <input value={tfOrigem} onChange={e => setTfOrigem(e.target.value)} placeholder="Número da conta" /></div>
        <div className="form-group"><label className="fl">Conta de destino</label>
          <input value={tfDestino} onChange={e => setTfDestino(e.target.value)} placeholder="Número da conta" /></div>
        <div className="form-group"><label className="fl">Valor (R$)</label>
          <input type="number" step="0.01" value={tfValor} onChange={e => setTfValor(e.target.value)} placeholder="0,00" /></div>
        <div className="form-group"><label className="fl">Descrição</label>
          <input value={tfDesc} onChange={e => setTfDesc(e.target.value)} placeholder="Opcional" /></div>
        <button className="btn btn-primary" onClick={transferir}>Transferir →</button>
        <ResBox>{resTf}</ResBox>
      </Card>
    </div>
  )
}
