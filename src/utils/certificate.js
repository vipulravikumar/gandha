export function downloadCertificate({
  name,creator,blend,analysis,design
}) {
  const canvas = document.createElement('canvas')

  canvas.width=1400
  canvas.height=1900

  const ctx=canvas.getContext('2d')

  const bg=ctx.createLinearGradient(0,0,1400,1900)
  bg.addColorStop(0,'#08261e')
  bg.addColorStop(.5,'#10372b')
  bg.addColorStop(1,'#061b17')

  ctx.fillStyle=bg
  ctx.fillRect(0,0,1400,1900)

  ctx.strokeStyle='#d6b478'
  ctx.lineWidth=3
  ctx.strokeRect(50,50,1300,1800)

  ctx.lineWidth=1
  ctx.strokeRect(68,68,1264,1764)

  function text(value,y,size,color='#e9cf97',font='Georgia'){
    ctx.fillStyle=color
    ctx.textAlign='center'
    ctx.font=`${size}px ${font}`
    ctx.fillText(String(value),700,y,1160)
  }

  function line(y) {
    ctx.beginPath()
    ctx.moveTo(210,y)
    ctx.lineTo(1190,y)
    ctx.strokeStyle='#d6b47880'
    ctx.lineWidth=1
    ctx.stroke()
  }

  function ornament(x,y) {
    ctx.save()
    ctx.translate(x,y)

    for(let i=0;i<12;i++) {
      ctx.rotate(Math.PI/6)
      ctx.beginPath()
      ctx.ellipse(0,-25,10,25,0,0,Math.PI*2)
      ctx.strokeStyle='#d6b478'
      ctx.stroke()
    }

    ctx.restore()
  }

  ornament(130,130)
  ornament(1270,130)
  ornament(130,1770)
  ornament(1270,1770)

  text('गन्ध',170,70)
  text('G A N D H A',260,73)
  text('THE ROYAL ATTAR LABORATORY',325,25,'#c3cdbb','Arial')

  line(375)

  text('Certificate of Fragrance Creation',455,51)

  text('This certifies that',530,29,'#d9dfd0')

  text(creator || 'Guest Perfumer',610,55,'#fff0ca')

  text('has created the virtual fragrance',677,29,'#d9dfd0')

  text(name || 'Royal Attar',780,72,'#eac783')

  text(analysis.family,847,35,'#e7ddc3')

  text(`${design} Collection`,900,26,'#b7c6b9')

  line(946)

  text('THE COMPOSITION',1010,26,'#d6b478','Arial')

  const visible=blend.filter(item => item.percentage>0)

  visible.forEach((item,index) => {
    const column=index%2
    const row=Math.floor(index/2)

    const x=column===0?180:740
    const y=1080+row*48

    ctx.fillStyle=item.color
    ctx.beginPath()
    ctx.arc(x,y-8,10,0,Math.PI*2)
    ctx.fill()

    ctx.fillStyle='#eee6d0'
    ctx.font='25px Georgia'
    ctx.textAlign='left'
    ctx.fillText(item.name,x+25,y,345)

    ctx.fillStyle='#e4c183'
    ctx.textAlign='right'
    ctx.fillText(`${item.percentage}%`,x+465,y)
  })

  line(1555)

  text('INDIAN KNOWLEDGE SYSTEMS',1620,25,'#e3c589','Arial')

  text('Fragrance of the Past',1680,36)

  text('RV College of Engineering, Bengaluru',1735,25,'#b6c8b9','Arial')

  text(
    new Date().toLocaleDateString('en-IN',{
      day:'numeric',
      month:'long',
      year:'numeric'
    }),
    1780,22,'#b6c8b9','Arial'
  )

  text('Educational virtual composition · Not a manufacturing formula',
    1815,16,'#b6c8b9','Arial')

  const link=document.createElement('a')

  link.download=`GANDHA-${(name || 'Attar')
    .replace(/[^a-zA-Z0-9]+/g,'-')}.png`

  link.href=canvas.toDataURL('image/png')
  link.click()
}
