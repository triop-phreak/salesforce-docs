---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f72343e35ef6d300d19a2af1288cae82c026b998a7127c824db02c2c26e556fe
title: "Esempio: esaltare utilizzando i calcoli"
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89ce8bf33c4f0b9658f35e5f16a7cda5d50a610acd1a3e47a34c6ec30695df6d
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Esempio: esaltare utilizzando i calcoli

L’esaltazione è una tecnica per mostrare soglie distinte basate sui valori di una misurazione. Per esempio, potresti voler codificare a colori le vendite in modo che quelle oltre i 10.000 appaiano in verde e quelle sotto i 10.000 in rosso. Un calcolo a esaltazione è solo un caso particolare di un calcolo che si traduce in una misura distinta. Una misura distinta è un calcolo che è una variabile dipendente (e quindi una misurazione), ma che si traduce in un risultato distinto (invece di un risultato continuo). Da qui deriva il nome di misura distinta. Ecco un esempio:

![Finestra di dialogo di calcolo che mostra una formula che utilizza la funzione IIF per verificare se una condizione è soddisfatta e restituisce un valore se TRUE, un altro valore se FALSE e un terzo valore facoltativo o NULL se sconosciuto.](/tableau/current/it-it/public/desktop/it-it/Img/calc_spotlight1.png)

La formula in questo esempio definisce una misura distinta denominata Esaltazione delle vendite. Le misure distinte appaiono sempre con l’icona abc di colore blu nel riquadro Dati. L’Esaltazione delle vendite è classificata come misurazione in Tableau perché è una funzione di un’altra misurazione; è distinta perché produce valori distinti (“Positivi” e “Negativi”). Ecco un esempio di questa misurazione categorica in uso:

![Tabella in una visualizzazione che mostra le vendite per varie categorie e sottocategorie in tre segmenti: Consumer, Corporate e Home Office.](/tableau/current/it-it/public/desktop/it-it/Img/calc_spotlight2.png)

Qui, Esaltazione delle vendite è su Colore nella scheda Indicatori. Appare con il prefisso AGG perché si tratta di un calcolo aggregato. Ai valori superiori e inferiori ai 10.000 vengono assegnati colori diversi.