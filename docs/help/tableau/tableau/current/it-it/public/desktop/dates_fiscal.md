---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a8593761cb94a14d263bb53609b8508e2046b2548686ea83f840b8207edd542
title: Date fiscali
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dates_fiscal.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dates_fiscal.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce1ad0a18c0357a71b346d07875cf001e18aba50695ed08df6e45c30065dface
description: Display dates using fiscal-year equivalents by setting a fiscal year start month on the data source.
products:
  - Tableau Desktop
  - Tableau Public
---
[Passa al contenuto principale](#main-content)

# Date fiscali

In alcuni casi, un campo data deve essere espresso in termini dell’anno fiscale di un’organizzazione. Gli anni di calendario vanno dall’1 gennaio al 31 dicembre, ma l’anno fiscale di un’organizzazione potrebbe iniziare in un mese diverso. Ad esempio, l’anno fiscale di una società può essere compreso tra l’1 giugno e il 31 maggio. In questi casi, è opportuno visualizzare alcuni valori di data in una vista utilizzando gli equivalenti fiscali (Anno fiscale, Trimestre fiscale e Numero settimana fiscale) anziché gli equivalenti di calendario.

Per impostare il mese di inizio dell’anno fiscale per un’origine dati, segui la procedura indicata di seguito:

1. Fai clic con il pulsante destro del mouse (Control-clic su Mac) sull’origine dati nel riquadro Dati, in modo da aprire la finestra di dialogo Proprietà data.
2. Imposta il campo Inizio anno fiscale sul mese appropriato.

Per ogni dimensione data, imposta separatamente il mese d’inizio dell’anno fiscale. Nel riquadro Dati, fai clic con il pulsante destro del mouse su una dimensione data (CtrL+clic su Mac) e seleziona Proprietà predefinite > Inizio anno fiscale.

L’utilizzo del Calendario fiscale può influenzare un determinato livello di dimensione data, a seconda del caso specifico.

<table class="table--plain"><thead><tr><th>Livello data</th><th>Dopo la conversione a fiscale</th></tr></thead><tbody><tr><td>Anno</td><td>Rispecchia l’anno fiscale. Ad esempio, se <span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, l’anno per la data 1 giugno 2004 sarà visualizzato come FY 2005.</td></tr><tr><td>Trimestre</td><td><p>Il trimestre riflette il trimestre fiscale. Ad esempio, se <span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, il trimestre per la data 1 giugno 2004 sarà Q1.</p></td></tr><tr><td>Mese</td><td>Nessuna modifica di comportamento. Il mese di calendario è uguale al mese fiscale.</td></tr><tr><td>Giorno</td><td>Nessuna modifica di comportamento. Il giorno del calendario corrisponde al giorno fiscale.</td></tr><tr><td>Ora</td><td>Nessuna modifica di comportamento. L’ora di calendario corrisponde all’ora fiscale.</td></tr><tr><td>Minuto</td><td>Nessuna modifica di comportamento. Il minuto di calendario è uguale al minuto fiscale.</td></tr><tr><td>Secondo</td><td>Nessuna modifica di comportamento. Il secondo di calendario è uguale al secondo fiscale.</td></tr><tr><td>Numero della settimana</td><td><p>Il numero della settimana riflette il numero della settimana fiscale. Ad esempio, se <span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, il numero della settimana per la data 1 aprile 2004 sarà 1.</p></td></tr><tr><td>Giorno della settimana</td><td>Nessuna modifica di comportamento. Il calendario dei giorni feriali è lo stesso dei giorni feriali fiscali.</td></tr><tr><td>MM/YYYY</td><td>Nessuna modifica di comportamento. Questo formato di data mostra sempre le date del calendario, anche quando è stato assegnato un anno fiscale.</td></tr><tr><td>M/D/Y</td><td>Questo formato di data mostra sempre le date del calendario, anche quando è stato assegnato un anno fiscale.</td></tr></tbody></table>

Gli unici livelli data che indicano esplicitamente che il calendario fiscale è in uso sono il livello Anno e Trimestre. In particolare, gli anni e i trimestri fiscali vengono visualizzati con il prefisso FY. Ciò non vale tuttavia per i mesi fiscali o per i numeri di settimana, che non vengono mostrati con indicazioni fiscali speciali.

Le designazioni dell’anno fiscale per ogni dimensione data specificata si applicano a tutte le istanze del campo nella cartella di lavoro Tableau. Le date fiscali possono essere applicate solo alle dimensioni in un’origine dati relazionale.

La formattazione dell’anno fiscale si applica a tutti i formati di data che includono un anno o un anno e un trimestre. In particolare, se applichi un formato data personalizzato e utilizzi solo i segnaposto “y” e “q”, l’indicazione `FY` sarà aggiunta all’inizio di ogni anno.

## Livelli di data

Quando una dimensione data utilizza un calendario fiscale, solo i seguenti troncamenti e parti di data presenti nella vista rifletteranno il calendario fiscale:

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><b>Parte o troncamento della data</b></td><td><b>Quando si utilizza un calendario fiscale</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte della data dell’anno</td><td><span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, l’anno per la data dell’1 giugno 2004 verrebbe quindi visualizzato come FY 2005.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte della data del trimestre</td><td><span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, il trimestre per la data 1 giugno 2004 sarebbe Q1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Parte della data del numero della settimana</td><td><span class="uicontrol">Inizio anno fiscale</span> è impostato su aprile, il numero della settimana per la data 1 aprile 2004 sarà 1.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncamento della data dell’anno</td><td><span class="uicontrol">Inizio anno fiscale</span> è impostato su maggio, la data 1 giugno 2004 diverrebbe 1 maggio 2004.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td>Troncamento della data del trimestre</td><td><span class="uicontrol">Inizio anno fiscale</span> è impostato su luglio, la data 1 giugno 2004 diverrebbe 1 aprile 2004.</td></tr></tbody></table>