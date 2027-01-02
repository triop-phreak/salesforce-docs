---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 567f85558b02b010830009ee5a9c71b68b78977a109c325c69cbcc145caffcb2
title: Insiemi per i principali N e altri
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/sortgroup_sets_topn.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/sortgroup_sets_topn.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5630ab9d3c64ca982371bf0a0fd578b4b8759316465dacae7d0b28adb1c540a9
description: Use sets and a parameter to create a Top N and Others view.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Insiemi per i principali N e altri

Se raccogli grandi insiemi di dati che desideri visualizzare, puoi limitare la mole di informazioni visualizzate in un sottoinsieme importante di record che ti consente di agevolare il lavoro e di rispondere a domande relative ai dati in modo più efficiente.

In questo articolo viene descritto come creare una vista interattiva che separa i clienti in due gruppi dinamici:

- I principali N clienti
- Tutti gli altri clienti

La vista include un controllo che gli utenti possono modificare per cambiare il numero di clienti inclusi nel gruppo Principali clienti. Quando gli utenti cambiano il numero di clienti, la vista viene aggiornata di conseguenza.

### Insiemi e origini dati supportati

Il metodo descritto in questo articolo consente di creare una vista dei principali clienti utilizzando la funzionalità interni/esterni di un insieme.

Gli insiemi sono stati introdotti con la versione 8.0 di Tableau Desktop.

Per le connessioni live, la funzionalità interni/esterni richiede un’origine dati relazionale o multidimensionale.

Se utilizzi un’origine dati basata su file, ad esempio una cartella di lavoro di Microsoft Excel o un file di testo, puoi eseguire un’estrazione con cui creare gli insiemi.

### Fase 1: creare il parametro

1. In Tableau Desktop apri una nuova cartella di lavoro ed esegui la connessione all’origine dati Sample-Superstore.
2. Apri un nuovo foglio di lavoro.
3. Nel riquadro Dati fai clic sulla freccia a discesa nell’angolo superiore destro e seleziona Crea parametro.
4. Nella finestra di dialogo Crea parametro, procedi come segue:

- Nella casella di testo Nome digita Principali clienti 2.
- In Tipo di dati, seleziona Numero intero.
- In Valore corrente digita 5.
- In Valori consentiti seleziona Intervallo.
- Sotto la voce Intervallo di valori esegui le operazioni seguenti:
    
    - Fai clic su Minimo e digita 5.
    - Fai clic su Massimo e digita 20.
    - Fai clic su Dimensione passaggio e digita 5.

Questo parametro verrà utilizzato con l’insieme N principale che verrà creato nel passaggio successivo per modificare rapidamente il valore N principale nella vista.

### Fase 2: creare l’insieme dei principali N clienti

1. Nel riquadro Dati, fai clic con il pulsante destro del mouse sulla dimensione **Nome cliente** e seleziona **Crea** > **Insieme**.
2. Nella finestra di dialogo Crea insieme visualizzata, procedi come segue:

- Nella casella di testo **Nome** digita **Principali N clienti in base alle vendite**.
- Fai clic sulla scheda **In alto**.
- Seleziona **Per campo**.
- Dall’elenco a discesa Campo (Categoria) seleziona **Vendite**.
- Dall’elenco a discesa Aggregazione, seleziona **Somma**.

- Al termine, fai clic su **OK**.

### Fase 3: impostare la vista

1. Nel riquadro Dati, in **Insiemi**, trascina **Principali N clienti in base alle Vendite** nello spazio **Righe**.
2. Trascina la dimensione **Nome cliente** nello spazio **Righe**, collocandola sulla destra dell’insieme.
3. Trascina la misura **Vendite** nello spazio **Colonne**.
4. Sulla barra degli strumenti, fai clic sul pulsante Ordine decrescente ![Icona di ordinamento decrescente.](/tableau/current/it-it/public/desktop/it-it/Img/sort_descend.png) per assicurarti che l’insieme funzioni.
    
    ![Grafico a barre orizzontali delle vendite in ordine decrescente.](/tableau/current/it-it/public/desktop/it-it/Img/top-n-others2.1.png)
5. Nel riquadro Dati, fai clic con il pulsante destro del mouse sull’insieme **Principali N clienti in base alle vendite** e quindi fai clic su **Crea campo calcolato**.
6. Nella finestra di dialogo Campo calcolato visualizzata, svolgi i passaggi seguenti:

- Nella casella di testo **Nome** digita **Etichette del sottoinsieme**.
- Nella casella di testo **Formula** digita la formula seguente per creare etichette dinamiche per i clienti all’interno dell’insieme:
    
    `IF [Top N Customers by Sales]   THEN "Top " + str([Top Customers 2]) + " Customers"   ELSE "Others"   END`
- Al termine, fai clic su **OK**.

8. Nel riquadro Dati, trascina **Etichette del sottoinsieme** nello spazio **Righe**, collocando tale voce tra l’insieme Principali N clienti e la dimensione **Nome cliente**.
9. Nello spazio **Righe** fai clic con il pulsante destro del mouse sull’insieme **interni/esterni (Principali N clienti in base alle vendite)** e quindi deseleziona **Mostra intestazione**.

Così facendo, le etichette interni/esterni vengono nascoste mantenendo l’ordinamento in modo che il sottoinsieme Principali N compaia sempre nella parte superiore della vista.

11. Nel riquadro Dati, trascina l’insieme **Principali N clienti in base alle vendite** in **Colore** nella scheda **Indicatori**.
    
    ![Grafico a barre orizzontali che mostra le vendite per cliente.](/tableau/current/it-it/public/desktop/it-it/Img/top-n-others9.png)

### Fase 4: combinare l’insieme Principali N con un parametro dinamico

1. Nel riquadro **Dati**, fai clic con il pulsante destro del mouse sui **Principali N clienti in base alle vendite**, quindi seleziona **Modifica insieme**.
2. Nella finestra di dialogo Modifica insieme, procedi come segue:
    
    - Seleziona la scheda **In alto**.
    - Fai clic sul menu a discesa Valore e seleziona il parametro **Principali clienti 2**.
    - Fai clic su **OK**.

![Principali N clienti per vendite impostati nel parametro dinamico Principali clienti 2.](/tableau/current/it-it/public/desktop/it-it/Img/top-n-others3.png)

In questo modo si collega l’insieme **Principali N clienti in base alle vendite** con il parametro dinamico **Principali clienti 2**, anziché a un elenco statico di 10.

Questo parametro verrà utilizzato in combinazione con l’insieme Principali N clienti in base alle vendite per regolare il valore Principali N nella vista.

6. Nel riquadro Dati, in Parametri, fai clic con il pulsante destro del mouse sul parametro **Principali clienti 2** e seleziona **Mostra parametro**.
    
    Puoi controllare il valore Principali N utilizzando il controllo parametro **Principali clienti 2** che compare nella vista.
    
    ![Creare un insieme di clienti principali.](/tableau/current/it-it/public/desktop/it-it/Img/settopn2.gif)

## Ulteriori suggerimenti per migliorare la funzionalità della vista

Di seguito sono riportati alcuni passaggi aggiuntivi che puoi eseguire per offrire ai visualizzatori maggiore flessibilità nella visualizzazione dei sottoinsiemi dei clienti.

1. Dal menu a discesa del riquadro **Dati** seleziona **Crea parametro.**
2. Nella finestra di dialogo Crea Parametro visualizzata, procedi come segue:

- In **Nome**, digita **Espandi o comprimi**.
- Per **Tipo di dati**, seleziona **Stringa**.
- Per **Valori consentiti**, seleziona **Elenco**.
- Nella **Lista di valori** digita i valori **Espandi** e **Comprimi**.
    
    ![Elenco di valori per il parametro Espandi o Comprimi.](/tableau/current/it-it/public/desktop/it-it/Img/top-n-param-dialog.png)
- Al termine, fai clic su **OK**.

4. Seleziona **Analisi** > **Crea campo calcolato**.
5. Nella finestra di dialogo Crea campo calcolato esegui le operazioni seguenti per creare un calcolo che utilizza il parametro appena creato. Questo calcolo consente agli utenti di specificare come visualizzare i clienti nel sottoinsieme Altro:

- In **Nome**, immetti **Calcolo nomi clienti**.
- Nella casella della formula digita la formula seguente e quindi fai clic su **OK**:
    
    `IF [Expand or Collapse]="Collapse" THEN   IF [Top N Customers by Sales]   THEN [Customer Name]   ELSE "Others" END   ELSE [Customer Name] END`

7. Nel riquadro Dati, in Parametri, fai clic con il pulsante destro del mouse sul parametro **Espandi o comprimi** e seleziona **Mostra parametro**.
8. Dallo spazio **Colonne**, trascina la misura **SOMMA(Vendite)** in **Etichetta** sulla scheda **Indicatori**.
9. Nel riquadro Dati, trascina **Calcolo nomi clienti** direttamente al di sopra del campo **Nome cliente** nello spazio **Righe** in modo da sostituirlo.
    
    ![Trascina una cartella e rilasciala sullo spazio Righe.](/tableau/current/it-it/public/desktop/it-it/Img/OMsetTopN1.gif)

Ora puoi utilizzare il controllo parametro **Espandi o Comprimi** per visualizzare l’elenco dei nomi nell’insieme Principali N clienti e i restanti clienti raggruppati sotto un’unica voce **Altri**.

![Parametro Espandi o Comprimi.](/tableau/current/it-it/public/desktop/it-it/Img/OMsetTopN2.gif)