import { useState } from 'react'
import { motion } from 'motion/react'
import { jam, rupiah, tanggalPanjang } from '../lib/format'

const EASE = [0.16, 1, 0.3, 1]
// animasi masuk: naik sedikit + muncul, dengan jeda (detik) supaya bagian tiket terbaca satu per satu
const reveal = (delay) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5, ease: EASE, delay },
})

// Tampilan tiket. Dipakai setelah memesan dan saat "Cek tiket".
export default function Ticket({ ticket, title = 'Pesanan berhasil', onDone, doneLabel = 'Selesai' }) {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(ticket.code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard diblokir: kode tetap bisa disalin manual */
    }
  }

  return (
    <div className="ticket-wrap">
      <motion.p className="ticket-ok" {...reveal(0.05)}>{title}</motion.p>
      <motion.article
        className="ticket"
        aria-label={`Tiket ${ticket.code}`}
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
      >
        <div className="ticket-top">
          <motion.h2 className="ticket-film" {...reveal(0.25)}>{ticket.movie}</motion.h2>
          <motion.p className="ticket-meta" {...reveal(0.3)}>
            {tanggalPanjang(ticket.starts_at)} · {jam(ticket.starts_at)}
          </motion.p>
          <motion.p className="ticket-meta" {...reveal(0.35)}>{ticket.hall}</motion.p>
          <motion.p className="ticket-seats" {...reveal(0.4)}>{ticket.seats.map((s) => s.label).join(', ')}</motion.p>
        </div>
        <motion.div
          className="ticket-cut"
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.5 }}
        />
        <div className="ticket-bottom">
          <motion.p className="ticket-label" {...reveal(0.6)}>Kode pesanan</motion.p>
          <p className="ticket-code" aria-label={ticket.code}>
            {[...ticket.code].map((ch, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                style={{ display: 'inline-block' }}
                initial={{ opacity: 0, y: '0.4em' }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: EASE, delay: 0.75 + i * 0.06 }}
              >
          {ch}
        </motion.span>
      ))}
    </p>
    <motion.p className="ticket-meta" {...reveal(1.2)}>
      {ticket.name} · {rupiah(ticket.total)}
    </motion.p>
  </div>
</motion.article>
<motion.p className="demo-note" {...reveal(1.3)}>Tunjukkan kode ini di loket untuk mencetak tiket.</motion.p>
              <motion.div className="ticket-actions" {...reveal(1.4)}>
        <button className="btn" onClick={onDone}>{doneLabel}</button>
        <button className="link" onClick={copy}>{copied ? 'Tersalin' : 'Salin kode'}</button>
      </motion.div>
    </div>
  )
}

