// Build ke baad static SEO pages + sitemap banata hai (dist/)
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
const S = 'https://shriramjankisewatrust.com', N = 'Shri Ram Janki Seva Trust'
const A = 'Luvkushnagar, Ramghat (near Shyama Sadan), Ayodhya Dham, Uttar Pradesh 224123'
const pages = [
 ['about-us', 'About Us | Shri Ram Janki Seva Trust Ayodhya', 'Shri Ram Janki Seva Trust, Ramghat, Ayodhya Dham ke baare mein: yatri seva, katha, yagya aur pooja.', 'हमारे बारे में',
  [['Trust kya seva karta hai?', 'Yatri niwas, Shrimad Bhagwat Katha, Ram Katha, yagya anushthan, pooja aur jyotish paramarsh.'], ['Sanidhya kiska hai?', 'Katha aur anushthan Neeraj Das Ji Maharaj ke sanidhya mein hote hain.'], ['Trust kahan hai?', 'Luvkushnagar, Ramghat, Shyama Sadan ke paas, Ayodhya Dham.']]],
 ['room-booking-ayodhya', 'Room Booking in Ayodhya Ramghat | Shri Ram Janki Seva Trust', 'Ramghat, Ayodhya mein AC, Non-AC room aur group stay ke liye online inquiry bhejein ya seva desk ko call karein.', 'अयोध्या में रूम बुकिंग',
  [['Booking kaise karein?', '<a href="/#booking">Online inquiry form</a> bharein ya call / WhatsApp karein.'], ['Booking kab pakki hoti hai?', 'Availability aur tariff seva desk call par confirm karti hai. Sirf inquiry bhejne se room pakka nahi hota.'], ['Saath kya laayein?', 'Valid government ID. Check-in 12:00 PM, check-out 11:00 AM.'], ['Cancel karne par kya hoga?', '<a href="/refund-policy">Cancellation & Refund Policy</a> padhein.']]],
 ['faq', 'FAQ | Ayodhya Yatri Niwas, Katha, Pooja & Daan', 'Room, check-in, katha, pooja aur daan se jude aam sawalon ke jawab.', 'अक्सर पूछे जाने वाले सवाल',
  [['Kaun se room hain?', 'A.C., Non-A.C. aur group stay.'], ['Check-in aur check-out?', '12:00 PM aur 11:00 AM.'], ['Katha ya pooja kaise book karein?', 'Tithi aur avsar phone par batayein.'], ['Daan kaise karein?', '<a href="/#donate">Donation section</a> mein diye UPI ID / bank account par.']]],
 ['yatri-niwas-ramghat-ayodhya', 'Yatri Niwas in Ramghat Ayodhya | AC, Non-AC Rooms & Group Stay', 'Ramghat, Ayodhya mein yatriyon ke liye AC, Non-AC room aur group stay. Tariff aur availability ke liye seva desk ko call karein.', 'अयोध्या रामघाट में यात्री निवास',
  [['Kaun se room milte hain?', 'A.C. room, Non-A.C. room aur yatri group ke liye group stay (dormitory).'], ['Check-in aur check-out kab hai?', 'Check-in 12:00 PM aur check-out 11:00 AM. Valid government ID saath laayein.'], ['Room ka kiraya kitna hai?', 'Tariff aur availability seva desk call par confirm karti hai.']]],
 ['bhagwat-katha-ayodhya', 'Bhagwat Katha & Ram Katha in Ayodhya | Neeraj Das Ji Maharaj', 'Ayodhya Dham mein Shrimad Bhagwat Katha aur Ram Katha ka aayojan. Tithi aur vyavastha ke liye trust se sampark karein.', 'अयोध्या में श्रीमद् भागवत कथा एवं राम कथा',
  [['Katha kaun karte hain?', 'Trust mein katha aur anushthan Neeraj Das Ji Maharaj ke sanidhya mein hote hain.'], ['Booking kaise karein?', 'Apni pasand ki tithi aur avsar phone par batayein. Vyavastha aur shartein trust ke saath tay hoti hain.'], ['Kya thahrne ki suvidha hai?', 'Ramghat par yatri niwas mein AC, Non-AC room aur group stay uplabdh hai, availability ke anusar.']]],
 ['yagya-pooja-ayodhya', 'Yagya, Rudrabhishek & Navgrah Pooja in Ayodhya', 'Ayodhya mein yagya anushthan, Rudrabhishek, Navgrah shanti, Ramarcha pooja aur jyotish paramarsh.', 'अयोध्या में यज्ञ, अनुष्ठान एवं पूजा',
  [['Kaun si pooja hoti hai?', 'Yagya anushthan, Rudrabhishek, Navgrah shanti pooja aur Ramarcha pooja.'], ['Muhurat kaise tay hota hai?', 'Jyotish aur muhurat paramarsh ke liye call karein ya apni jaankari bhejein.'], ['Dakshina kitni hai?', 'Vivaran pooja ke prakar ke anusar phone par bataya jata hai.']]],
 ['donate-seva-ayodhya', 'Donate in Ayodhya | Katha, Yagya & Yatri Seva', 'Shri Ram Janki Seva Trust, Ayodhya mein katha, yagya aur yatri niwas seva ke liye daan karein.', 'अयोध्या धाम में सेवा एवं दान',
  [['Daan kis kaam aata hai?', 'Katha, yagya, pooja aur yatri niwas seva mein.'], ['Daan kaise karein?', 'Website ke donation section mein diye trust ke UPI ID / bank account par. Payment reference sambhal kar rakhein.']]],
]
const css = 'body{margin:0;font:16px/1.7 system-ui,sans-serif;background:#fffaf1;color:#3b2a30}main{max-width:720px;margin:auto;padding:24px}h1,h2{font-family:Georgia,serif;color:#4b0718;line-height:1.3}a{color:#4b0718}.b{display:inline-block;margin:6px 8px 6px 0;padding:12px 22px;border-radius:99px;background:#d7a84f;font-weight:700;text-decoration:none}'
const nav = [['/', 'Home'], ['/about-us', 'About'], ['/room-booking-ayodhya', 'Book Room'], ['/faq', 'FAQ'], ['/contact', 'Contact']].map(([h, n]) => `<a href="${h}">${n}</a>`).join(' · ')
const ld = (o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`
const out = (slug, html) => { mkdirSync(`dist/${slug}`, { recursive: true }); writeFileSync(`dist/${slug}/index.html`, html) }
for (const [slug, title, desc, h1, qa] of pages) {
  const url = `${S}/${slug}`
  out(slug, `<!doctype html><html lang="hi-Latn-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title.replace(/&/g,'&amp;')}</title><meta name="description" content="${desc}"><link rel="canonical" href="${url}"><link rel="icon" href="/favicon.svg"><meta property="og:type" content="website"><meta property="og:title" content="${title.replace(/&/g,'&amp;')}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${S}/images/og-cover.jpg"><meta name="twitter:card" content="summary_large_image"><style>${css}</style>${ld({ '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebPage', '@id': url, url, name: title, description: desc, about: { '@id': `${S}/#org` } },
    { '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: `${S}/` }, { '@type': 'ListItem', position: 2, name: h1, item: url }] }] })}</head><body><main><p><strong>${N}</strong></p><nav>${nav}</nav><h1>${h1}</h1><p>${desc}</p><p><a class="b" href="tel:+919454191686">Call 9454191686</a><a class="b" href="https://wa.me/919454191686">WhatsApp</a></p>${qa.map(([q, a]) => `<h2>${q}</h2><p>${a}</p>`).join('')}<h2>Pata</h2><p>${N}, ${A}</p><h2>Aur dekhein</h2><ul>${pages.filter((p) => p[0] !== slug).map((p) => `<li><a href="/${p[0]}">${p[3]}</a></li>`).join('')}</ul></main></body></html>`)
}
// Policy pages: apna title + canonical
const base = readFileSync('dist/index.html', 'utf8')
const policy = { privacy: 'Privacy Policy', terms: 'Terms & Conditions', 'refund-policy': 'Cancellation & Refund Policy', contact: 'Contact Us' }
for (const [slug, t] of Object.entries(policy)) {
  const title = `${t} | ${N}`, desc = `${t} - ${N}, Ramghat, Ayodhya Dham.`
  out(slug, base.replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${desc}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${S}/${slug}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${S}/${slug}`)
    .replace(/<link rel="alternate"[^>]*>\s*/g, '').replace(/<noscript>[\s\S]*?<\/noscript>/, ''))
}
const urls = ['', ...pages.map((p) => p[0]), ...Object.keys(policy)]
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `<url><loc>${S}/${u}</loc></url>`).join('\n')}\n</urlset>\n`)
