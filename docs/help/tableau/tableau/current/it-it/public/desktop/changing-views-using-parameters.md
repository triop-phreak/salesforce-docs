---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b81e80c7aedc97c4dda3122b01ce72119e4d4bf495efad49a850c9060920dea5
title: Utilizza i parametri per rendere le viste più interattive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c1d922f069ede89d406e162e407264879b05fefabf7f833d1cd22e7d6977368
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Utilizza i parametri per rendere le viste più interattive

I parametri sono utili quando desideri aggiungere interattività e flessibilità a un report o per sperimentare scenari ipotetici. Supponi di non essere sicuro di quali campi includere nella vista o quale layout sarebbe più adatto per i tuoi utenti. Puoi incorporare i parametri nella vista per consentire agli utenti di scegliere come desiderano visualizzare i dati.

Quando utilizzi i parametri, devi legarli in qualche modo alla vista:

- Puoi utilizzare i parametri nei calcoli e nei campi calcolati utilizzati nella vista.
- Puoi visualizzare il controllo dei parametri nella vista per la selezione dei parametri da parte dell’utente.
- Puoi fare riferimento ai parametri nelle [azioni dei parametri](https://help.tableau.com/current/public/desktop/it-it/actions_parameters.htm).

Prima di iniziare, decidi quali campi desideri rendere interattivi. Ad esempio, puoi consentire agli utenti di visualizzare le categorie all’interno di una dimensione in base al colore, oppure i dati sulle vendite in un periodo di tempo che scelgono, e così via. L’esempio qui descritto imposta una tabella per la quale gli utenti possono selezionare le dimensioni da visualizzare nelle colonne e nelle righe.

**Guarda un video:** per una presentazione approfondita, guarda [Parameters | Oh, the places you’ll go!](https://youtu.be/Xk9HnpmWtsU) (45 minuti).  
  
**Ulteriori informazioni:** consulta [Usare i parametri per aggiungere più viste alla visualizzazione](http://www.tableau.com/it-it/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) sul [blog](https://www.tableau.com/it-it/about/blog) di Tableau e diversi argomenti pratici su come usare i parametri sul sito Web di [Data School](https://www.thedataschool.co.uk/).

## Creare i parametri

Nella seguente procedura viene utilizzata la cartella di lavoro di esempio Superstore per creare nuovi parametri.

1. Apri Tableau Desktop e apri la cartella di lavoro di esempio “Superstore”.
2. Nel riquadro Dati fai clic sulla freccia a discesa nell’angolo superiore destro e seleziona Crea parametro.
3. Nella finestra di dialogo Crea parametro, procedi come segue:

1. Assegna un nome al parametro in modo che gli utenti possano sapere quale effetto produrrà la sua modifica. Questo esempio utilizza **Seleziona Colonna 1 Intestazione**.
2. Per **Tipo di dati**, seleziona **Stringa**.
3. Per **Valori consentiti**, seleziona **Elenco**, digita **Nessuno** come primo valore nell’elenco, quindi premi **INVIO**.
4. Completa l’elenco digitando i nomi dei campi di dimensione aggiuntivi che desideri esporre tramite il parametro.
    
    **Nota:** in questo esempio vengono utilizzati il nome del cliente, il segmento del cliente, la regione, il dipartimento e i campi della categoria. Si tratta di dimensioni dello stesso tipo di dati (stringa). Se desideri includere in questo elenco una misura come il profitto, un’opzione potrebbe essere quella di convertire la misura in un valore stringa. Lo puoi fare quando costruisci il campo calcolato, usando la funzione `STR()`. Questo articolo riguarda solo lo scenario del tipo di dati singolo.
    
    Il comando **Visualizza come** assegna pseudonimi di default al nome del campo e per questo esercizio puoi lasciarlo invariato.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/change-view-parameters-DPV.png)
5. Fai clic su **OK** per ritornare alla finestra di dialogo Campo calcolato.

5. Ripeti il passaggio precedente per creare i parametri aggiuntivi seguenti:
    
    - Seleziona la colonna 2 Intestazione
    - Seleziona la riga 1 Intestazione
    - Seleziona la riga 2 Intestazione
    
    **Suggerimento:** anziché digitare ogni valore nell’elenco, fai clic su **Aggiungi valori da > Parametri** per aggiungerli da **Seleziona Colonna 1 Intestazione**.

## Creare i campi calcolati

Nella seguente procedura viene utilizzato l’esempio Superstore per creare i campi calcolati che utilizzeranno i parametri.

1. Nel riquadro Dati fai clic sulla freccia a discesa nell’angolo superiore destro e seleziona Crea campo calcolato.
2. Nella finestra di dialogo Campo calcolato, per Nome digita Colonna 1 Categoria.
3. Nella finestra di dialogo Campo calcolato, per **Formula**, crea il calcolo seguente:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/change-views-parameters2.png)
    
    Conferma che il messaggio di stato indica che la formula è valida, quindi fai clic su **OK**.
    
    **Nota:** ELSE tiene conto del valore **Nessuno** che hai incluso nel parametro e restituisce una stringa vuota.
4. Crea altri tre campi calcolati, uno per ciascun parametro aggiuntivo creato:
    
    | Nome parametro | Nome campo calcolato |
    | --- | --- |
    | Seleziona la colonna 2 Intestazione | Riga 2 Categoria |
    | Seleziona la riga 1 Intestazione | Riga 1 Categoria |
    | Seleziona la riga 2 Intestazione | Riga 2 Categoria |
    
    La formula di base per ogni campo calcolato è uguale a quella del passaggio precedente, ad eccezione di un parametro diverso in ogni campo calcolato `CASE``statement.`

## Consenti agli utenti di interagire con le viste

Infine, esponi il controllo parametro in modo che gli utenti possano selezionare le categorie che desiderano visualizzare.

1. Per ogni parametro creato, esegui le operazioni seguenti:
    
    In Parametri, fai clic con il pulsante destro del mouse sul parametro e seleziona **Mostra controllo parametro**.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/change-views-parameters4.png)
2. Nel riquadro Dati, trascina i campi calcolati creati negli spazi Colonne e Righe.
3. Nel riquadro Dati, trascina una misura nella vista. In questo esempio, le **Vendite** vengono collocate sull’**Etichetta** nella scheda Indicatori.
4. Effettua un test dei parametri selezionando i campi nei controlli parametri.
    
    **Suggerimenti:**
    
    - Ordina i campi della dimensione dinamica alfabeticamente.
    - Nascondi le etichette dei campi per righe e colonne.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/change-views-parameters5.png)
5. Reimposta tutti i parametri su **Nessuno** e pubblica la cartella di lavoro in Tableau Server.
    
    ![](/tableau/current/it-it/public/desktop/it-it/Img/change-views-parameters6.png)
    
    Gli utenti possono impostare i propri report, salvare le impostazioni dei parametri e condividere viste con altri utenti.

## Informazioni aggiuntive

Per informazioni sulla creazione dinamica delle viste, consulta [Scambiare le misure utilizzando i parametri](https://help.tableau.com/current/pro/desktop/it-it/parameters_swap.htm).

Per informazioni sulle diverse aree dell’interfaccia Tableau in cui puoi creare e incorporare parametri, consulta [Creare parametri](https://help.tableau.com/current/public/desktop/it-it/parameters_create.htm) e gli argomenti correlati nella Guida di Tableau.

**Dichiarazione**: questo argomento include informazioni sui parametri di un blog di terze parti, ovvero [l’Information Lab: Data School](http://www.thedataschool.co.uk/blog/). Tieni presente che, mentre facciamo ogni sforzo per mantenere accurati i riferimenti a contenuti di terze parti, le informazioni fornite qui potrebbero cambiare senza preavviso in quanto il contenuto del sito di terze parti può cambiare.