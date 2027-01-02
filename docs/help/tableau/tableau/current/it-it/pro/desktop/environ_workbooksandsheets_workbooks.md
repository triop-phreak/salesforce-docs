---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2585128dd8a25ec578cae423b4eb8bd1e21222d69e32d6186dc599f688b5da2
title: Creare o aprire cartelle di lavoro
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/environ_workbooksandsheets_workbooks.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/environ_workbooksandsheets_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4096f887221f89587f6fff096b8c0f88221e2860549acf22a0df8ac26b3b8ff6
description: Create, open, and manage Tableau workbooks, including published workbooks.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Creare o aprire cartelle di lavoro

Una cartella di lavoro contiene uno o più fogli, ognuno dei quali può essere un foglio di lavoro, una dashboard o una storia. Puoi utilizzare le cartelle di lavoro per organizzare, salvare, condividere e pubblicare i risultati.

- [Creare o aprire una cartella di lavoro](#open-workbook-windows)
- [Aprire una cartella di lavoro con una connessione dati non supportata su Mac](#open-workbook-mac)
- [Aprire una cartella di lavoro pubblicata dal server](#open-from-server) in locale

## Creare o aprire una cartella di lavoro

Quando apri Tableau, viene aperta automaticamente una nuova cartella di lavoro vuota.

**Per creare una nuova cartella di lavoro**, seleziona File \> Nuovo

**Per aprire una cartella di lavoro esistente**, fai clic sull’immagine di anteprima della cartella di lavoro nella pagina iniziale.

È possibile aprire più cartelle di lavoro contemporaneamente. Ogni cartella di lavoro viene visualizzata nella propria finestra.

**Nota:** quando apri più cartelle di lavoro di Tableau Desktop su Mac, vengono create più istanze dell’applicazione, ognuna con la relativa icona nel Dock. Ciò differisce da un comportamento tipico dell’applicazione Mac, in cui un’istanza gestisce tutti i documenti aperti.

## Aprire una cartella di lavoro con una connessione dati non supportata su Mac

Quando si lavora con Tableau Desktop su Mac, potrebbe essere necessario aprire una cartella di lavoro di Windows contenente origini dati non supportate in Tableau Desktop su Mac. A tale scopo, esegui la procedura seguente:

1. In Tableau Desktop su Windows, salva la cartella di lavoro come estrazione. Per creare e salvare un’estrazione, nel menu Dati, seleziona un’origine dati e quindi scegli Estrarre dati.

![Percorso di estrazione dei dati su Mac OS.](/tableau/current/it-it/pro/desktop/it-it/Img/extract_data_macQSG.png)

3. Apri il file di estrazione (.hyper) che hai salvato in Tableau Desktop sul Mac.

## Aprire una cartella di lavoro pubblicata dal server

Se è stata concessa l’autorizzazione Scarica/Salva una copia per una cartella di lavoro pubblicata, puoi utilizzare Tableau Desktop per aprire la cartella di lavoro dal server. Quando apri una cartella di lavoro dal server e apporti delle modifiche, puoi salvarla nel computer o, se ti è stata concessa l’autorizzazione Modifica, puoi salvare le modifiche direttamente nel server.

**Per aprire una cartella di lavoro dal server**

1. Seleziona Server > Apri cartella di lavoro.
    
    ![Un menu a discesa con opzioni per disconnettersi, aprire una cartella di lavoro, pubblicare una cartella di lavoro, creare un filtro utente e accedere a Tableau Public.](/tableau/current/it-it/pro/desktop/it-it/Img/open1.png)
2. Se non hai ancora effettuato l’accesso a Tableau Server o Tableau Cloud, esegui l’operazione al prompt dei comandi.
    
    Se non sai come accedere al server utilizzato, consulta [Accedere a Tableau Server o Tableau Cloud da Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm).
3. Nella finestra di dialogo Apri cartella di lavoro da Tableau Server, seleziona la cartella di lavoro che desideri aprire e quindi fai clic su Apri.
    
    **Suggerimento:** puoi utilizzare l’elenco a discesa Trova o la casella Cerca per individuare la cartella di lavoro desiderata. In alternativa, puoi eseguire la ricerca in tutte le cartelle di lavoro sul sito oppure cercare per tag, publisher, progetto o cartelle di lavoro che hai pubblicato.