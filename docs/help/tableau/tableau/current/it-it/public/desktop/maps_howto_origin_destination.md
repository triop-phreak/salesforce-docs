---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8a9f16fe786cb6a3d2e42dba013570709194dca6adb916a8c9597723cec417b
title: Creare mappe che mostrano i percorsi tra origini e destinazioni in Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/maps_howto_origin_destination.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/maps_howto_origin_destination.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 232fdf1fe0061a754eb2ecc659fe40bacc202299a53380eb99d000de4562d37f
description: Create spider (origin-destination) maps that show paths between hubs and points.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare mappe che mostrano i percorsi tra origini e destinazioni in Tableau

In Tableau Desktop puoi creare delle mappe che mostrano i percorsi tra origini e destinazioni. Le mappe di questo tipo prendono il nome di mappe a tela di ragno o mappe origine-destinazione.

Le mappe a tela di ragno sono ideali quando si utilizzano hub che si connettono a molti punti circostanti. Si tratta di un ottimo metodo per mostrare il percorso tra un’origine e una o più posizioni di destinazione.

Esistono diversi modi per creare mappe a tela di ragno in Tableau. In questa sezione sono presenti due esempi che illustrano come creare una mappa a tela di ragno. Segui gli esempi in questo argomento per sapere come configurare l’origine dati e creare la vista per due diverse mappe a tela di ragno.

Per altri esempi che potrebbero essere più adatti ai tuoi dati, consulta le seguenti cartelle di lavoro su Tableau Public:

- [Larghezza di banda della torre di trasmissione dello Stretto di Puget](https://public.tableau.com/shared/Z4WHPB222?:display_count=yes)
- [Strategie di reclutamento nella Premier League inglese](https://public.tableau.com/views/EPLRecruitmentStrategies_10_0/EPLTransferMovement?:embed=y&:display_count=yes)
- [Ritardi delle partenze aeree statunitensi del 2014](https://public.tableau.com/views/OnTimeFlights2014_92/Departures?:embed=y&:display_count=yes)

Nota: negli esempi seguenti, l’origine dati ha dei punti che hanno ciascuno un ID percorso univoco e si trovano ciascuno su una riga diversa. Se i dati di origine e destinazione si trovano sulla stessa riga, è possibile utilizzare la funzione MAKELINE per generare un indicatore lineare tra due punti spaziali. Consulta [Creare una visualizzazione utilizzando MAKELINE](https://help.tableau.com/current/public/desktop/it-it/functions_functions_spatial.htm#Create2).

## Esempio 1: traffico della stazione metro a Parigi, Francia

Impara a crearla

### Impostare l’origine dati

Per creare questo tipo di mappa a tela di ragno in Tableau, l’origine dati deve includere le seguenti informazioni:

- Un ID percorso per ogni percorso univoco. Per maggiori informazioni, consulta la [Colonna Gruppo di linee (ID percorso)](#LineGroup) indicata di seguito.
- Numeri per definire l’ordine di disegno di ogni punto dati (posizione). Per maggiori informazioni, consulta la [Colonna Ordine dei punti](#Order) indicata di seguito.
- Coordinate di latitudine e longitudine per ogni posizione. Vedi la tabella di esempio di seguito.
- Una colonna con i nomi delle località (consigliato, ma non obbligatorio).

La seguente tabella è un frammento dell’origine dati Trasporti inclusa nella [Cartella di lavoro di esempio 1 Creare mappe a tela di ragno in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) su Tableau Public. Contiene dati sul traffico metro per tutte le linee metropolitane a Parigi, Francia. In questo esempio sono incluse le prime tre stazioni della metro per due linee e le colonne obbligatorie **Gruppo di linee (ID percorso), Ordine dei punti,** **Latitudine** e **Longitudine**. Contiene inoltre le colonne aggiuntive **Linea**, **S******tazione**** e **Traffico** per maggiore chiarezza e organizzazione, sebbene non siano richieste per creare la vista mappa.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Linea</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Gruppo di linee (ID percorso)</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ordine dei punti</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Stazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitudine</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Longitudine</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Traffico</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">La Défense (Grande Arche)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,891934</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,237883</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">14.275.382</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Esplanade de la Défense</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,887843</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,250442</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">9.843.051</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pont de Neuilly</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,884509</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,259892</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">6.902.931</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Boulogne-Jean-Jaurès</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,842222</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,238836</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">3.847.782</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Porte d’Auteuil</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">48,848074</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2,258648</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">687.237</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10 BOUCLE</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Michel-Ange-Auteuil</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">48,847740</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">2,264297</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">2.222.709</td></tr></tbody></table>

**Colonna Gruppo di linee (ID percorso)**

Per ogni percorso è presente una chiave o una stringa univoca che viene aggiunta a ogni posizione del percorso.

In questo esempio la colonna Gruppo di linee (ID percorso) viene utilizzata per identificare ogni percorso univoco. Userai questa colonna per creare la tua mappa a tela di ragno.

Ad esempio, nella tabella precedente sono presenti due linee metro (1 e 10 Boucle) e ognuna di esse presenta un ID percorso univoco nella colonna **Gruppo di linee (ID percorso)**. Per la linea metropolitana 1, il Gruppo di linee è 1. Per la linea metropolitana 10 Boucle, il Gruppo di linee è 10. Ogni posizione nella linea 1 contiene il gruppo di linee 1 e ogni posizione nella linea 10 contiene il gruppo di linee 10.

Colonna Ordine dei punti

Questa colonna definisce l’ordine dei punti e la direzione in cui la linea viene tracciata dal primo all’ultimo punto dati sulla mappa. In questo esempio, corrisponde all’inizio e la fine della linea metropolitana. Questo campo è molto importante se si dispone di più di due posizioni in un percorso, in quanto disegna i percorsi nell’ordine desiderato (puoi pensare al campo come al collegare i puntini).

Nella tabella di esempio riportata in precedenza, sulla linea 1 sono presenti tre stazioni. Sono elencate in ordine, da La Défense (Grande Arche) a Pont de Neuilly, utilizzando i numeri da **1** a **3** nella colonna **Or**d******ine dei punti**. Lo stesso vale per la linea 10 Boucle.

### Blocchi di base della mappa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Spazio Colonne</b>:</td><td><i>Longitudine</i> (misura continua, ruolo geografico di longitudine assegnato)</td></tr><tr><td><b>Spazio Righe</b>:</td><td><i>Latitudine</i> (misura continua, ruolo geografico di latitudine assegnato)</td></tr><tr><td><b>Dettaglio</b>:</td><td><i>Campo ID percorso</i> (dimensione distinta)</td></tr><tr><td><b>Percorso</b>:</td><td><i>Campo Ordine</i> (dimensione continua)</td></tr><tr><td><b>Tipo di indicatore</b>:</td><td><i>Linea</i></td></tr></tbody></table>

### Creare la vista mappa

Per seguire l’esempio, scarica la [Cartella di lavoro di esempio 1 Creare mappe a tela di ragno in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsinTableauExample/Feuille1) da Tableau Public e aprila in Tableau Desktop.

1. Nella **cartella di lavoro **di esempio Creare mappe a tela di ragno** in Tableau**, fai clic sull’icona Nuovo foglio di lavoro.
2. Nel nuovo foglio di lavoro, da Misurazioni, trascina Longitudine sullo spazio Colonne e Latitudine sullo spazio Righe.
3. Dal riquadro Dati, trascina Gruppo di linee (ID percorso) su Dettaglio nella scheda Indicatori.
4. Sulla scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Linea.
    
    La vista mappa viene aggiornata con una linea che collega tutti i punti. Il pulsante Percorso viene visualizzato nella scheda Indicatori.
    
    ![Grafico a linee su una mappa.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap7.png)
5. Dal riquadro Dati, trascina Ordine dei punti su Percorso nella scheda Indicatori.
    
    L’ordine dei punti viene aggregato come somma.
6. Nella scheda Indicatori, fai clic con il pulsante destro del mouse sul campo SUM(Ordine dei punti) e seleziona Dimensione.
    
    La vista mappa viene aggiornata con una linea per ogni linea metropolitana.
    
    ![Mappa che mostra una rete di linee blu.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap8.png)
7. Dal riquadro Dati, trascina Gruppo di linee (ID percorso) su Colore nella scheda Indicatori.
    
    A ogni linea è ora associato il proprio colore. Alla vista viene aggiunta una legenda dei colori.
8. Dal riquadro Dati, trascina Longitudine sullo spazio Colonne e posizionala a destra del primo campo Longitudine.
    
    Ora nello spazio Colonne sono presenti due campi Longitudine. La vista si aggiorna con due mappe identiche. La scheda Indicatori viene aggiornata con due schede, una per la mappa a sinistra e una per la mappa a destra. Puoi personalizzare le due schede per modificare i dettagli visivi di ciascuna vista mappa. È presente una scheda Tutte per controllare i dettagli visivi di entrambe le mappe contemporaneamente.
    
    ![Menu a discesa della scheda Indicatori con il tipo di Indicatore Linea selezionato.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap9.png)
9. Nella scheda Indicatori, fai clic sulla scheda inferiore **AVG (Longitudine) (2)**.
10. Nella scheda Indicatori, sotto la scheda AVG (Longitudine), fai clic sull’elenco a discesa Tipo di indicatore e seleziona Automatico.
    
    La vista mappa a destra viene aggiornata, diventando una mappa a punti.
    
    ![Mappa a doppio asse con una mappa a tela di ragno accanto a una mappa a punti.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap11.png)
11. Nello spazio Colonne, fai clic con il pulsante destro del mouse sul secondo campo AVG (Longitudine) (a destra) e seleziona Doppio asse.
    
    ![Mappa a doppio asse con una mappa a tela di ragno accanto a una mappa a punti.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap10.png)
    
    Ora le tue viste mappa sono disposte su due livelli, una sopra l’altra.
12. Dal riquadro Dati, trascina Traffico su Dimensione nella scheda Indicatori AVG (Longitudine) inferiore.
    
    Le dimensioni dei punti dati vengono aggiornate per mostrare la quantità di traffico per stazione.
13. Nella scheda Indicatori, fai clic su Dimensioni e sposta il dispositivo di scorrimento a destra.
14. Nella scheda Indicatori, fai clic su Colore. Quindi, da Effetti, fai clic sull’elenco a discesa **Bordo** e seleziona un colore.
    
    La vista è ora completa. Puoi individuare rapidamente le stazioni di ogni linea metropolitana con il traffico più elevato.
    
    ![Una mappa a tela di ragno con linee che collegano diversi hub.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap12.png)

#### Filtrare la quantità di informazioni nella vista

Se desideri filtrare il numero di linee da visualizzare nella vista:

- Dal riquadro Dati, trascina Gruppo di linee sullo spazio Filtri.
    
    Puoi anche fare clic con il pulsante destro del mouse sul campo Gruppo di linee e selezionare Mostra filtro per visualizzare una scheda Filtro nella vista.  
    ![Gruppo di linee in una mappa a tela di ragno.](/tableau/current/it-it/public/desktop/it-it/Img/maps_build9.png)

## Esempio 2: dati sul bike sharing a Seattle, Washington

Impara a crearla

### Impostare l’origine dati

Analogamente al primo esempio, per questo tipo di mappa a tela di ragno l’origine dati deve contenere le seguenti informazioni:

- Un ID percorso per ogni percorso univoco. Per maggiori informazioni, consulta la [Colonna ID percorso](#Path) indicata di seguito.
- Coordinate di latitudine e longitudine per ogni posizione. Vedi la tabella di esempio di seguito.

- Due righe nell’origine dati per ogni percorso. Devi disporre di una riga per i dati della posizione di origine e di una per i dati della posizione di destinazione, ripetuti per ogni percorso. Si tratta di un passaggio fondamentale che consente a Tableau di disegnare correttamente i percorsi. Per maggiori informazioni, consulta [Righe origine-destinazione](#Origin) qui sotto.

- Una colonna con i nomi delle località (consigliato, ma non obbligatorio).

Questo esempio è un frammento dell’origine dati Bike sharing di Seattle inclusa nella [Cartella di lavoro di esempio 2 Creare mappe a tela di ragno in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample). È presente una colonna per **Origine-destinazione**, **Stazione**, **ID percorso**, **Latitudine** e **Longitudine**. Per creare una mappa a tela di ragno sono obbligatorie solo le ultime tre colonne di questa origine dati, sebbene le colonne Origine-destinazione e Nome località offrano maggiore chiarezza e organizzazione.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origine-destinazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Stazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID percorso</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitudine</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitudine</b></td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2ff" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#ffdb99" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34843</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2d8b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-04</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61613</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,34108</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr style="background-color:#b2b2b2" class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-05</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61303</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34410</td></tr></tbody></table>

Righe origine-destinazione

Per ogni percorso univoco che si desidera creare è necessario che nell’origine dati sia presente una riga per la posizione di origine e una per la posizione di destinazione. Questo significa che la posizione di origine verrà associata a ogni posizione di destinazione.

Ad esempio, quando si visualizza il percorso di una bicicletta condivisa tra una posizione di origine e diverse posizioni di destinazione in una città, è necessaria una riga per la posizione di origine e una per quella di destinazione _per ogni singolo percorso_.

Nell’esempio precedente, la stazione di origine BT-01 viene associata a diverse posizioni di destinazione differenti (BT-01, BT-03, BT-04, BT-05) per mostrare che le biciclette sono state prelevate dalla posizione BT-01 e restituite alla stessa posizione o a una diversa. Ogni coppia origine-destinazione è basata sui colori per indicare il fatto che le due posizioni costituiscono un percorso. È presente una colonna per Origine-destinazione che illustra ulteriormente questo concetto, sebbene non sia obbligatoria.

Colonna ID percorso

La colonna ID percorso viene utilizzata per identificare ogni percorso univoco da origine a destinazione. Userai questa colonna per creare la tua mappa a tela di ragno.

Per ogni posizione di origine e di destinazione esiste una chiave o stringa univoca che le identifica come coppia.

Nell’esempio indicato di seguito, per il primo percorso origine-destinazione l’ID percorso è BT-01\_BT-01. Per il secondo percorso origine-destinazione, l’ID percorso è BT-01\_BT-03. Ogni ID percorso è elencato due volte, una per la posizione di origine e una per quella di destinazione. Anche in questo caso ogni coppia è basata sui colori per indicare il fatto che le due posizioni costituiscono un percorso.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Origine-destinazione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Nome posizione</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ID percorso</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Latitudine</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Longitudine</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#b2b2ff" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-01</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Origine</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyE-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">47,61841</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">-122,35101</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Destinazione</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-03</td><td style="background-color:#ffdb99" class="TableStyle-Basic-Border-BodyB-Column1-Body1">BT-01_BT-03</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">47,61576</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">-122,34843</td></tr></tbody></table>

**Nota**: l’ID percorso può essere qualsiasi cosa. Se tuttavia desideri creare campi calcolati complessi in modo da poter filtrare le posizioni in un secondo momento, è consigliabile mantenere gli ID percorso coerenti in tutti i percorsi. Un modo efficace per farlo consiste nel creare ID percorso composti dalla combinazione dei nomi delle posizioni di origine e di destinazione, separandoli con un delimitatore. Ad esempio, l’ID percorso per il percorso di origine BT-01 e il percorso di destinazione BT-03 è BT-01\_BT-03. Per un esempio del motivo per cui potrebbe essere preferibile denominare i percorsi in questo modo, consulta la sezione [Opzione 2: creare un filtro dinamico](#Filterodmaps).

### Blocchi di base della mappa:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>Spazio Colonne</b>:</td><td><i>Longitudine</i> (dimensione continua, ruolo geografico di longitudine assegnato)</td></tr><tr><td><b>Spazio Righe</b>:</td><td><i>Latitudine</i> (dimensione continua, ruolo geografico di latitudine assegnato)</td></tr><tr><td><b>Dettaglio</b>:</td><td><i>Campo ID percorso</i> (dimensione distinta)</td></tr><tr><td><b>Tipo di indicatore</b>:</td><td><i>Linea</i></td></tr></tbody></table>

### Creare la vista mappa

Dopo aver configurato l’origine dati, è possibile connettersi ad essa in Tableau Desktop e creare una mappa a tela di ragno. Per seguire l’esempio, scarica la [Cartella di lavoro di esempio 2 Creare mappe a tela di ragno in Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateSpiderMapsExampleWorkbook/SpiderMapSimpleFilterExample) da Tableau Public.

1. Dal riquadro Dati, trascina Longitudine nello spazio Colonne e Latitudine nello spazio Righe.
2. Nello spazio Colonne, fai clic con il pulsante destro del mouse sul campo Longitudine e seleziona Dimensione. Esegui la stessa operazione per il campo Latitudinenello spazio Righe.
    
    In questo modo le posizioni di origine e di destinazione non verranno aggregate.

Visualizzerai tutte le posizioni nell’origine dati come punti dati sulla mappa. In questo esempio è presente un punto dati per ogni posizione delle biciclette condivise nell’origine dati.

![Semplice mappa a punti delle località di Seattle.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap2.png)

5. Nella scheda Indicatori, fai clic sul menu a discesa Tipo di indicatore e seleziona Linea. La vista viene aggiornata per mostrare una linea che collega ogni punto dati, mentre la scheda Indicatori viene aggiornata con un pulsante Percorso.
    
    ![Mappa con numerose linee che collegano punti sulla costa.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap5.png)
6. Dal riquadro Dati, trascina ID percorso su Dettagli nella scheda Indicatori.

Se hai solo poche coppie origine-destinazione, la vista potrebbe avere un aspetto simile al seguente:

![Mappa a tela di ragno con linee che si estendono da un nodo centrale.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap3.png)

Tuttavia, se hai molte coppie origine-destinazione, la vista potrebbe avere un aspetto simile al seguente:

![Mappa con numerose linee che collegano punti sulla costa.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap4.png)

Questo è molto comune e può essere risolto filtrando gran parte dei percorsi dalla vista. Procedi alla sezione successiva per scoprire i diversi modi per eseguire questa operazione.

#### Filtrare la quantità di informazioni nella vista

Se l’origine dati contiene molte coppie origine-destinazione, è possibile filtrare la maggior parte di esse dalla vista.

**Opzione 1: creare un filtro semplice**

1. Dal riquadro Dati, trascina ID percorso sullo spazio Filtri.
2. Nella finestra di dialogo Filtro, procedi come segue:

- Nella scheda **Generale**, seleziona Nessuno.
- Fai clic sulla scheda Caratteri jolly.
- Nella scheda Caratteri jolly, per Valore di corrispondenza, immetti BT-01 e fai clic su Inizia con.
- Fai clic su OK.
    
    Questo filtro consente di restringere la vista per mostrare solo i percorsi che iniziano con BT-01.

**Opzione 2: creare un filtro dinamico**

Puoi inoltre creare un campo calcolato e combinarlo con un parametro in modo da poter passare da un percorso all’altro direttamente nella vista. Segui la procedura indicata di seguito per sapere come fare.

Fase 1: creare il parametro

1. Nel riquadro Dati, fai clic sul menu a discesa e seleziona Crea parametro.
2. Nella finestra di dialogo Crea parametro, procedi come segue:

- Denomina il parametro **StationSelected**.
- Per Tipo di dati, seleziona Stringa
- Per Valori consentiti, fai clic su Elenco, seleziona Aggiungi da campo, quindi seleziona il campo **Nomi** **posizione**.
- Fai clic su **OK**.

Fase 2: creare il campo calcolato

1. Seleziona Analisi > Crea campo calcolato.
2. Nell’editor di calcolo, assegna un nome al campo calcolato, **Seleziona per origine-destinazione**, quindi immetti la seguente formula:
    
    `IF      LEFT([Path ID], FIND([Path ID], "_") -1) = [StationSelected] THEN "Origin"      ELSEIF      RIGHT([Path ID], LEN([Path ID]) - FIND([Path ID], "_")) = [StationSelected] THEN "Destination"      ELSE      "Unselected stations"   END`
    
    Nella [tabella precedente](#table), ogni ID percorso (ad esempio BT-01\_BT-03) contiene un carattere di sottolineatura (**\_**) come delimitatore per separare il nome della posizione di origine (BT-01) dal nome della posizione di destinazione (BT-03). Questo delimitatore viene utilizzato nella formula per indicare quali posizioni (selezionate nel parametro creato al passaggio 1 di questa procedura) sono di origine e quali sono invece posizioni di destinazione. Il parametro creato in precedenza viene utilizzato anche nella formula (StationSelected).
3. Verifica che il calcolo sia valido, quindi fai clic su OK.

Fase 3: aggiungere il campo calcolato allo spazio Filtri

1. Dal riquadro Dati, trascina il campo calcolato nello spazio Filtri.
2. Nella finestra di dialogo Filtro, seleziona Origine, quindi fai clic su **OK**.

Fase 4: visualizzare il controllo del parametro

Nel riquadro Dati, fai clic con il pulsante destro del mouse sul parametro creato e seleziona Mostra controllo del parametro.

Ora puoi selezionare un’origine dal controllo del parametro nella vista. Gli indicatori nella vista mappa verranno aggiornati.

![Mappa origine-destinazione con linee blu che si estendono da un punto su una costa.](/tableau/current/it-it/public/desktop/it-it/Img/spidermap1.png)

## Vedi anche:

Post della Community di Tableau: [Origin-Destination Maps (or Flow Maps)](https://community.tableau.com/people/sarah.battersby.0/blog/2018/01/12/origin-destination-maps-or-flow-maps)

[Creare mappe che mostrano un percorso nel tempo in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_howto_flow.htm)

[Concetti di mapping in Tableau](https://help.tableau.com/current/public/desktop/it-it/maps_build.htm)

[Creare parametri](https://help.tableau.com/current/public/desktop/it-it/parameters_create.htm)

[Filtrare i dati dalle viste](https://help.tableau.com/current/public/desktop/it-it/filtering.htm)