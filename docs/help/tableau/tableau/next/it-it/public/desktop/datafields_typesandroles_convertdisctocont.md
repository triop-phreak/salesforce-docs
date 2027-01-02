---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18e009c6b27a67e23614db8b97d8dead1d02adf6c4f1d54cb162701fc25a787e
title: Convertire i campi tra distinto e continuo
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fa3aa1f9506e6e3683f512af3dab6651e4444a0f7d6b173d61e634c3f6e92bd
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Convertire i campi tra distinto e continuo

Puoi convertire le misurazioni da distinte a continue o da continue a distinte. Inoltre, puoi convertire le dimensioni della data e altre dimensioni numeriche in modo che siano distinte o continue. Per maggiori informazioni sui campi continui e distinti, consulta [Dimensioni e misure, blu e verde](https://help.tableau.com/v0.0/public/desktop/it-it/datafields_typesandroles.htm).

Puoi anche [Convertire una misura in una dimensione](https://help.tableau.com/v0.0/public/desktop/it-it/datafields_typesandroles_convertdimtomeas.htm).

## Convertire misurazioni

Puoi convertire le misurazioni da distinte a continue o da continue a distinte. Fai clic sul campo e seleziona Distinta o Continua. Il campo è verde quando è continuo e blu quando è distinto.

Per le misurazioni nel riquadro Dati, fai clic con il pulsante destro del mouse sul campo e seleziona Converti in distinto o Converti in continuo. Il colore del campo cambia di conseguenza.

## Convertire i campi data

Puoi convertire i campi Data nel formato distinto e continuo. Le date distinte operano come etichette e le date continue avranno un asse simile a una misura.

Fai clic sul campo Data nella vista e scegli una delle opzioni nel menu contestuale per modificarlo da discreto a continuo o da continuo a discreto.

Per convertire un campo Data nel riquadro Dati (e quindi determinare il risultato predefinito quando lo trascini in una vista), fai clic con il pulsante destro del mouse sul campo e seleziona Converti in distinto o Converti in continuo.

## Utilizzare la finestra di dialogo Rilascia campo

Come scorciatoia in alcuni casi di utilizzo, puoi fare clic con il pulsante destro del mouse e trascinare (Opzione + trascinare su Mac) un campo dal riquadro Dati alla vista. Verrà aperta la finestra di dialogo Rilascia campo contenente diverse forme del campo. Le opzioni disponibili dipendono dal tipo di dati del campo trascinato. Questa finestra di dialogo viene utilizzata principalmente per scegliere l’aggregazione, ma potrebbe proporre opzioni per passare da una dimensione a una misura o per scegliere tra continuo e discreto.

![](/tableau/next/it-it/public/desktop/it-it/Img/dropfield_string.png "Finestra di dialogo Rilascia campo per una dimensione stringa")

Seleziona l’opzione che desideri utilizzare e fai clic su OK per completare l’azione di trascinamento.