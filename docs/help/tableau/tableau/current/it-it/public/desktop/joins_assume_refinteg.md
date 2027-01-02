---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 250aee06062f8c07783fd35a0516a8688ba8d2abf9e3c54f7b6ac78813396a51
title: Presupposizione dell’integrità referenziale per i join
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/joins_assume_refinteg.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/joins_assume_refinteg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ddc93510cb4db9e7fb1ed96c5a38c925ba6dd735affe49336eb646b3bcc30deb
description: Improve join query performance by assuming referential integrity.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Presupposizione dell’integrità referenziale per i join

In alcuni casi, puoi migliorare le prestazioni delle query per i join selezionando l’opzione Presupponi integrità referenziale dal menu Dati. Se utilizzi questa opzione, Tableau includerà la tabella unita nella query solo se i campi nella vista vi fanno riferimento in modo specifico.

![Menu Dati con l’opzione Presupponi integrità referenziale selezionata.](/tableau/current/it-it/public/desktop/it-it/Img/joins_assumerefinteg.png)

L’utilizzo di questa impostazione è appropriato quando sai che i dati possiedono integrità referenziale (vedi la definizione riportata di seguito) ma il database non impone o non è in grado di imporre l’integrità referenziale. Configurare l’integrità referenziale nel database è un’opzione migliore rispetto all’utilizzo di questa impostazione, poiché può migliorare le prestazioni sia nel database sia in Tableau. L’opzione Presupporre integrità referenziale in Tableau può influire solo sulle prestazioni di Tableau. Se i dati non hanno integrità referenziale e attivi questa impostazione, i risultati delle query potrebbero non essere affidabili.

Per comprendere l’integrità referenziale, immagina di connetterti ai dati di vendita con due tabelle: Vendite e Catalogo prodotti. Queste due tabelle sono illustrate di seguito:

<table><colgroup></colgroup><tbody><tr><td><p><b>Vendite</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID prodotto (codice esterno)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Importo vendite</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Data transazione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table></td><td><p><b>Catalogo prodotti</b></p><table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID prodotto (codice primario)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Nome del prodotto</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Tablet da 10 pollici</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Smartphone</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Lampada da tavolo</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Memory stick</td></tr></tbody></table></td></tr></tbody></table>

Poiché tutti i prodotti venduti devono avere una voce nel Catalogo prodotti, ogni riga della tabella Vendite ha una riga corrispondente nella tabella Catalogo prodotti. Quando queste due tabelle vengono unite all’ID prodotto, otterrai una tabella simile alla seguente:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID prodotto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome del prodotto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ID prodotto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Importo vendite</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Data transazione</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tablet da 10 pollici</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">100</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">01/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tablet da 10 pollici</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2000</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">02/10/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Smartphone</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">50</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30/09/2012</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Lampada da tavolo</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">21/08/2012</td></tr></tbody></table>

Supponiamo di creare una vista per esaminare l’Importo vendite per Regione. Per impostazione predefinita, trascinando il campo Importo vendite nella vista puoi creare una query simile alla seguente:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\] S INNER JOIN \[Product Catalog\] P ON S.ProductID = P.ProductID

Selezionando Presupporre integrità referenziale indichi a Tableau che le tabelle unite hanno integrità referenziale. In altre parole, confermi che la tabella Vendite avrà sempre una riga corrispondente nella tabella Catalogo prodotti. Poiché ciò è vero, a Tableau non serve alcuna informazione dalla tabella Catalogo prodotti per restituire questi risultati. Quando trascini il campo Importo vendite nella vista, Tableau può semplificare la query in:

SELECT SUM(\[Sales Amount\]) FROM \[Sales\]

Questa query semplificata può spesso restituire risultati più veloci perché rimuove l’operazione di unione. Questa opzione ha effetto solo sui join interni e non sulle origini dati con una singola tabella.