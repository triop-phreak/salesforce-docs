---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68f9bf05d2ca1ee53fd9457245af7abc1bfc0e1c4fffbec29945e0324d317c5e
title: Connettersi ai dati usando Tableau Server o Tableau Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 604a94d78fc4f012d4de652fef7d6c3189104d441f7550706490560f411b7063
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Connettersi ai dati usando Tableau Server o Tableau Cloud

Quando Tableau Catalog è abilitato nel tuo ambiente, sono disponibili ulteriori opzioni di connessione.Per ulteriori informazioni, consulta “Informazioni su Tableau Catalog” nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm), “Informazioni su connessioni virtuali e criteri dati” nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm) e [Connettersi alle origini dati pubblicate](https://help.tableau.com/current/prep/it-it/prep_connect.htm#published_datasource) nella Guida di Tableau Prep Builder.

## Connettersi da Tableau Desktop

1. Avvia Tableau Desktop e, nel riquadro Connetti in Ricerca dati, seleziona Tableau Server.
2. Per connetterti a Tableau Server, immetti il nome del server e quindi scegliere Connetti.
    
    Per connetterti a Cloud, seleziona Tableau Cloud in Connessione rapida.
    
    ![Finestra di dialogo Accesso a Tableau Server](/tableau/current/it-it/pro/desktop/it-it/Img/examples_tableau_server_sign_in.png)
    
    **Suggerimento:** se non ti disconnetti, Tableau Desktop salverà la connessione al server in modo da poter saltare la fase 3.Puoi anche ignorare il passaggio se l’opzione Kerberos è attivata in Tableau Server e il computer dispone di credenziali valide.Per maggiori informazioni, consulta [Mantenere Tableau Desktop connesso automaticamente a Tableau Cloud oTableau Server](https://help.tableau.com/current/pro/desktop/it-it/sign_in_server.htm#Automati).
3. Per effettuare l’accesso:
    - Per Tableau Server, immetti il nome utente e la password.
    - Per Tableau Cloud, immetti l’indirizzo e-mail e la password.
4. Seleziona i dati a cui connetterti.La finestra di dialogo Ricerca dati visualizza un elenco scorrevole di contenuti popolari di vario tipo.Se hai una licenza di Data Management, puoi connetterti ai dati con una connessione virtuale e se hai Data Management con Tableau Catalog abilitato, puoi anche connetterti a risorse esterne, come database, file e tabelle.
    
    Il campo di ricerca reattivo mostra un elenco di suggerimenti che viene aggiornato mentre inserisci il testo.Puoi filtrare i risultati per tipo di dati, stato della certificazione o altri filtri che dipendono dal tipo di dati selezionato.Ad esempio, alcuni tipi di dati potrebbero consentire di filtrare in base a tag, tipo di connessione, avvisi sulla qualità dei dati o altri criteri.Le versioni precedenti della finestra di dialogo hanno un aspetto e un funzionamento leggermente diverso, ma la funzionalità generale è simile.
    
    ![Pagina Ricerca dati](/tableau/current/it-it/pro/desktop/it-it/Img/search_for_data_desktop.png)
    
    Nota:
    
    - i dati per i quali ti mancano le autorizzazioni di connessione non sono disponibili (visualizzati in grigio).
    - Le risorse esterne (database, file e tabelle) non sono disponibili (visualizzate in grigio) fino a quando Catalog non ne completa l’acquisizione.
    - Se selezioni un’origine dati cubo (multidimensionale), verrà visualizzata la finestra di dialogo Crea copia locale e sarà necessario creare una copia locale dei dati prima di avviare l’analisi.
    - In Web authoring puoi creare una connessione con un sottoinsieme di connettori dati supportati da Tableau Desktop.Se un’origine dati, un database, un file o una tabella sono disattivati, non è possibile connettersi da Tableau Server o Tableau Cloud.Tuttavia, puoi connetterti dal riquadro Connetti di Tableau Desktop, se disponi delle autorizzazioni corrette.
5. Dopo aver selezionato i dati a cui collegarti, fai clic su Connessione.
6. Seleziona la scheda foglio per avviare l’analisi.

Nel riquadro Dati, le origini dati pubblicate in Tableau Server o Tableau Cloud sono visualizzate con un’icona Tableau.

![Esempio di icona di Tableau](/tableau/current/it-it/pro/desktop/it-it/Img/examples_tableau_server_icon.png)

Puoi scaricare una copia locale dell’origine dati in modo da poter, ad esempio, lavorare offline o apportare modifiche a un’origine dati senza modificare l’originale.Per scaricare una copia locale, nel menu Dati, seleziona l’origine dati, quindi fai clic su Crea copia locale.Viene aggiunto un duplicato dell’origine dati al pannello Dati.

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Connessione alle origini dati pubblicate durante la progettazione Web

Gli utenti di Tableau Desktop che creano e personalizzano le connessioni dati per l’utilizzo con Tableau possono pubblicare le proprie origini dati su Tableau Server o Tableau Cloud.La pubblicazione consente la condivisione dei dati tra colleghi, inclusi quelli che non utilizzano Tableau Desktop, ma che dispongono dell’autorizzazione per modificare le cartelle di lavoro nell’ambiente di modifica Web.

Se disponi dell’autorizzazione per modificare le cartelle di lavoro in un browser, segui questi passaggi per connetterti alle origini dati pubblicate durante una connessione a Tableau Server o Tableau Cloud.Per maggiori informazioni, consulta [Modificare le viste di Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/web_author_build_view.htm) e [Uso di Tableau sul Web](https://help.tableau.com/current/pro/desktop/it-it/web_author_home.htm).

**Nota:** per connetterti ai dati, è necessaria l’autorizzazione per la creazione e la modifica di viste.

### Aggiungere altri dati a una vista esistente

1. In un sito Tableau Server o Tableau Cloud, seleziona una vista da modificare.
2. In modalità di modifica, fai clic sull’icona Nuova origine dati (![Icona Nuova origine dati.](/tableau/current/it-it/pro/desktop/it-it/Img/datasource_using1.png)).
3. Nella pagina Connetti ai dati, le opzioni che puoi vedere e selezionare dipendono dalle tue autorizzazioni:
    - Su questo sito.Seleziona un’origine dati pubblicata dall’elenco, quindi seleziona Aggiungi origine dati.
        
        Quando Tableau Catalog è abilitato nel tuo ambiente, puoi selezionare Origini dati, Database e file o Tabelle e oggetti dall’elenco a discesa Tipo di contenuti.Seleziona i dati a cui desideri connetterti, quindi fai clic su Connessione.
    - FileTrascina e rilascia un file o caricane uno dal computer.
    - Connettori.Connettiti ai tuoi dati utilizzando uno dei connettori elencati.

### Creare una cartella di lavoro con un’origine dati pubblicata

Puoi anche connetterti a un’origine dati pubblicata durante la creazione di una nuova cartella di lavoro:

1. Su un sito Tableau Server o Tableau Cloud, passa alla pagina Esplora e seleziona Tutte le origini dati dall’elenco a discesa.
2. Nell’elenco, seleziona la casella di controllo accanto ai dati che desideri utilizzare.
3. Nella parte superiore della pagina, dal menu a discesa Azioni, seleziona Nuova cartella di lavoro.

Per maggiori informazioni sulla connessione ai dati durante la progettazione sul Web, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_connect.htm).