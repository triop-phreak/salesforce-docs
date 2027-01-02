---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3cf98a238f42311095cbdc32cade47865045e48a893805dbca43ef272062b663
title: Correggere gli errori dei dati o combinare i membri della dimensione raggruppando i dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e47fe69278456bb00fc44d36ae92544f19df6ca80bf137e5a1190e3ba6a7aa9d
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
    
    - Con Tableau Desktop, fai clic sul pulsante Raggruppa![Icona di allegato a forma di graffetta e icona del menu contestuale.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc1.png) sulla barra degli strumenti, quindi fai clic con il pulsante destro del mouse e seleziona Raggruppa oppure fai clic sull’icona Raggruppa nelle informazioni.
    - In Tableau Server o Tableau Cloud, fai clic sull’icona Raggruppa nelle informazioni.
    
    ![Grafico a barre con due righe e tre colonne. La prima colonna è etichettata Sottocategoria e contiene i valori Accessori, Elettrodomestici, Arte, Raccoglitori.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc2.png)

I membri selezionati vengono combinati in un singolo membro. In questo esempio, la vista mostra la visualizzazione SUM(Sales) su tutte le rilegatrici, le buste e i fermagli come un unico marchio. Un valore predefinito viene creato automaticamente utilizzando i nomi dei membri combinati. La dimensione nello spazio Righe o Colonne viene sostituita dal nuovo campo raggruppato.

![Grafico a barre con due colonne. La prima colonna è etichettata “Sottocategoria” e contiene le sottocategorie dei prodotti. La seconda colonna è etichettata “Vendite” e contiene la somma delle vendite per ciascuna sottocategoria.](/tableau/current/it-it/public/desktop/it-it/Img/ad-hoc3.png)