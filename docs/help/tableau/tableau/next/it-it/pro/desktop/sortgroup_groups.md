---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dddb5f9f27e88e4906ae4c1aee6aaea12ca86c2767b8d91facc65b9b7dee1fc
title: Correggere gli errori dei dati o combinare i membri della dimensione raggruppando i dati
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 858bc6b11b6a0b452e2c87739d73cd17e154cb3d5d00086d2d1ae698560fc6ba
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Correggere gli errori dei dati o combinare i membri della dimensione raggruppando i dati

Se utilizzi i gruppi per correggere gli errori dei dati (ad esempio, per combinare "CA" e "California") o per combinare i membri delle dimensioni (ad esempio, per combinare le regioni "Est" e "Ovest"), l’opzione più semplice consiste nel selezionare le intestazioni nella vista.

1. Tieni premuto il tasto CTRL o MAIUSC sulla tastiera per selezionare più intestazioni nella vista. In Mac, tieni premuto il tasto Comando.
2. Per creare un gruppo, esegui le operazioni seguenti:
    
    - Con Tableau Desktop, fai clic sul pulsante Raggruppa![Icona di allegato a forma di graffetta e icona del menu contestuale.](/tableau/next/it-it/pro/desktop/it-it/Img/ad-hoc1.png) sulla barra degli strumenti, quindi fai clic con il pulsante destro del mouse e seleziona Raggruppa oppure fai clic sull’icona Raggruppa nelle informazioni.
    - In Tableau Server o Tableau Cloud, fai clic sull’icona Raggruppa nelle informazioni.
    
    ![Grafico a barre con due righe e tre colonne. La prima colonna è etichettata Sottocategoria e contiene i valori Accessori, Elettrodomestici, Arte, Raccoglitori.](/tableau/next/it-it/pro/desktop/it-it/Img/ad-hoc2.png)

I membri selezionati vengono combinati in un singolo membro. In questo esempio, la vista mostra la visualizzazione SUM(Sales) su tutte le rilegatrici, le buste e i fermagli come un unico marchio. Un valore predefinito viene creato automaticamente utilizzando i nomi dei membri combinati. La dimensione nello spazio Righe o Colonne viene sostituita dal nuovo campo raggruppato.

![Grafico a barre con due colonne. La prima colonna è etichettata “Sottocategoria” e contiene le sottocategorie dei prodotti. La seconda colonna è etichettata “Vendite” e contiene la somma delle vendite per ciascuna sottocategoria.](/tableau/next/it-it/pro/desktop/it-it/Img/ad-hoc3.png)