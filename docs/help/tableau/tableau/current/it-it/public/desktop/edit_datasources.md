---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92fdd26e9089b1977e0d20c95baac03aa10647fd1e905c5549f11ec611e2d382
title: Modificare un’origine dati pubblicata
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f53ef5d76ae87c322eaef8c5ab91f9d1b070f590cd3955c5fb9967db256d9883
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Modificare un’origine dati pubblicata

Immagina di aver pubblicato un’origine dati e che il tuo team la stia utilizzando in una serie di cartelle di lavoro.È un buon inizio, ma hai in mente alcune modifiche che renderanno la tua origine dati eccezionale.Prima di implementare queste modifiche, vuoi vedere come appaiono le modifiche proposte in Tableau.Soprattutto, devi testare le modifiche per assicurarti che non influiscano negativamente sulle cartelle di lavoro esistenti che utilizzano l’origine dati.

La modifica di un’origine dati pubblicata consente di testare le modifiche e apportare miglioramenti all’origine dati, eseguendone la manutenzione come un’unica origine dati.

**Nota**: solo gli utenti con un ruolo sul sito Creator possono modificare le origini dati pubblicate nel browser.

In alternativa, puoi _estendere_ un’origine dati pubblicata apportando le modifiche in una nuova origine dati.Un’origine dati pubblicata estesa sovrappone le sostituzioni in una nuova origine dati senza modificare l’originale e mantiene una connessione a tale origine dati originale.Per maggiori informazioni, consulta [Espandere le origini dati pubblicate](https://help.tableau.com/current/pro/desktop/it-it/datasource_extend_compose.htm).

## Modificare e testare le modifiche

Che tu stia creando una nuova origine dati pubblicata o modificando un’origine dati pubblicata esistente, puoi creare relazioni e modificare il modello di dati dalla pagina Origine dati senza uscire dal browser.Quindi, utilizza l’area temporanea per testare le modifiche, creare cartelle, organizzare gerarchie e rinominare campi e alias prima di pubblicare l’origine dati.Durante la modifica dell’origine dati, avrai a disposizione tutte le stesse caratteristiche e funzionalità di cui disponi durante la creazione in Tableau Cloud.Per maggiori informazioni, consulta [Confronto tra le funzionalità di Web authoring e Tableau Desktop](https://help.tableau.com/current/pro/desktop/it-it/server_desktop_web_edit_differences.htm).

Per modificare un’origine dati pubblicata:

1. Dalla pagina Start o Esplora passa all’origine dati da modificare.
2. Fai clic su Modifica origine dati.  
    ![Pulsante Modifica origine dati](/tableau/current/it-it/public/desktop/it-it/Img/edit_published_data_source.png)
3. Fai clic sulla pagina Origine dati per creare join o modificare lo schema.
4. Fai clic sul foglio Area temporanea.
5. Dal riquadro Dati puoi creare cartelle, organizzare gerarchie, rinominare i campi e i relativi alias o aggiornare i metadati salvati con l’origine dati pubblicata.
6. Trascina e rilascia i campi nell’area temporanea per assicurarti che le modifiche funzionino come previsto.
7. Fai clic su Pubblica.

Come nel caso delle cartelle di lavoro, puoi anche utilizzare il comando Pubblica come se vuoi creare una copia dell’origine dati.

**Nota:** gli spazi personali non supportano le origini dati pubblicate.

## Eseguire il rollback delle modifiche

Per ripristinare l’ultima versione dell’origine dati pubblicata:

1. Passa all’origine dati da ripristinare.
2. Fai clic su File.
3. Scegli Ripristina pubblicato.

![Menu a discesa File, opzione Ripristina pubblicato](/tableau/current/it-it/public/desktop/it-it/Img/revert_to_published.png)

Verrà ripristinata l’ultima versione pubblicata dell’origine dati.

## Comprendere le connessioni supportate

La modifica delle origini dati pubblicate non supporta le origini dati che utilizzano password incorporate in Tableau Cloud e Tableau Server.

Inoltre, la pagina Origine dati non è disponibile per i tipi di connessione a origini dati pubblicate che non sono supportati inclusi, a titolo esemplificativo, i tipi di file .hyper.Per sapere quali tipi di connessione sono supportati, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/public/desktop/it-it/creator_connect.htm).

## Informazioni sulle autorizzazioni

Per modificare un’origine dati pubblicata, sarà necessaria una licenza Creator con autorizzazioni Salva o Salva con nome per le origini dati nella rispettiva cartella.Per maggiori informazioni, consulta [Autorizzazioni](https://help.tableau.com/current/online/it-it/permissions.htm).

## Modificare le origini dati pubblicate da un flusso

Se apporti modifiche a un’origine dati che è stata pubblicata da un flusso, le modifiche verranno sovrascritte durante il flusso pianificato successivo.Modifica invece l’origine dati nel flusso.Per maggiori informazioni, consulta [Pubblicare un flusso in Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/it-it/prep_conductor_publish_flow.htm).