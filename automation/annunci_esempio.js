// Annunci di ESEMPIO (noindex, etichettati). Per toglierli: cancellare _immobili/esempio-*.md
const fs = require('fs');
const L = [
 ['trilocale-mentana','Trilocale con balcone','trilocali','vendita','Mentana centro','139.000 €','80 m²|3 locali|1 bagno','casa-moderna',4],
 ['villino-fonte-nuova','Villino a schiera con giardino','case-a-schiera','vendita','Fonte Nuova, Tor Lupara','229.000 €','120 m²|4 locali|2 bagni','casa-giardino',5],
 ['bilocale-monterotondo','Bilocale vicino alla stazione','bilocali','vendita','Monterotondo Scalo','98.000 €','55 m²|2 locali|1 bagno','casa-moderna',6],
 ['box-monterotondo','Box auto singolo','box-auto','vendita','Monterotondo','22.000 €','18 m²|Serranda','chiavi-rogito',7],
 ['affitto-bilocale-mentana','Bilocale arredato in affitto','appartamenti-in-affitto','affitto','Mentana','550 € al mese','50 m²|2 locali|Arredato','casa-moderna',8],
 ['affitto-trilocale-monterotondo','Trilocale luminoso in affitto','appartamenti-in-affitto','affitto','Monterotondo','750 € al mese','85 m²|3 locali|Balcone','casa-moderna',9],
 ['affitto-box-fonte-nuova','Box auto in affitto','box-e-posti-auto-in-affitto','affitto','Fonte Nuova','90 € al mese','16 m²','chiavi-rogito',10]
];
for (const [id,t,cat,con,zona,prezzo,dati,foto,ord] of L) {
  fs.writeFileSync(`_immobili/esempio-${id}.md`, `---
layout: immobile
author_profile: false
classes: wide
title: "${t} (esempio)"
categoria: "${cat}"
contratto: "${con}"
zona: "${zona}"
prezzo: "${prezzo}"
foto: "/assets/foto/agenzia/${foto}.jpg"
dati: "${dati}"
ordine: ${ord}
noindex: true
sitemap: false
description: "Annuncio di esempio: ${t}, ${zona}."
---
**Annuncio di esempio: questo immobile non è reale.** Serve a mostrare come appare una scheda.
`);
}
// La villa (vera): stessi dati, testo piu' curato
const corpo = (f, s) => { const x = fs.readFileSync(f, 'utf8'); fs.writeFileSync(f, x.slice(0, x.indexOf('\n---', 3) + 4) + '\n' + s + '\n'); };
corpo('_immobili/villa-vendita.md', `Villa su tre piani con giardino a Mentana, zona Mezzaluna: 9 camere e 6 bagni. Si vende con il terreno agricolo adiacente di circa 600 m².

La villa è disponibile anche in affitto, intera o per singoli piani. Contattaci per informazioni o per fissare una visita.`);
corpo('_immobili/villa-affitto.md', `Villa con tre appartamenti e giardino a Mentana, zona Mezzaluna, per un totale di 18 posti letto. Si affitta intera o per singoli piani.

La villa è disponibile anche in vendita. Contattaci per il canone e per fissare una visita.`);
