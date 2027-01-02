---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a013da2c72d0f9816ff8d05a43733d8438980846461ba34a90f7718650c48c18
title: Aggiungere, rinominare, eliminare o attivare siti
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/it-it/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31059c8c8b4b7d3261fef5ba17f5b9f2759cfd7c5d93dd64ed0690686bdb8d34
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Passa al contenuto principale](#main-content)

# Aggiungere, rinominare, eliminare o attivare siti

In Tableau Cloud Manager (TCM), i siti che gestisci corrispondono ai siti Tableau Cloud all'interno della tua organizzazione. Per impostazione predefinita, un tenant contiene fino a 3 siti, ma questa capacità aumenta con diversi tipi di licenza: fino a 10 siti con una licenza [Enterprise](https://help.tableau.com/current/online/it-it/to_tab_enterprise_features.htm) e un massimo di 50 con una licenza [Tableau+](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm).

**Nota:** i clienti del programma pilota multi-sito non sono idonei a gestire più siti utilizzando Tableau Cloud Manager. Per maggiori informazioni sulla disponibilità delle funzionalità, contatta il rappresentante dell'account Tableau.

La pagina Siti contiene i dati per ogni sito nel tenant, inclusi la posizione del sito, il numero degli utenti e l'utilizzo dello spazio di archiviazione. TCM consente di gestire siti e utenti, ma non include la governance dei contenuti e delle impostazioni del sito. Queste funzionalità sono riservate agli utenti con ruolo di amministratore del sito, che dispongono dell'accesso e delle autorizzazioni necessarie a livello di sito.

Questo argomento illustra le fasi per aggiungere nuovi siti e modificare quelli esistenti in TCM.

## Aggiungere siti

In qualità di amministratore cloud, puoi espandere le funzionalità della tua organizzazione all'interno di Tableau Cloud aggiungendo nuovi siti. Tableau consiglia di creare siti quando è necessario gestire un insieme univoco di utenti e i relativi contenuti separatamente dagli altri. Prendi in considerazione la creazione di un sito per i seguenti scenari:

- **Separazione dell'ambiente:** per distinguere tra ambienti di sviluppo, test e produzione.
- **Isolamento del progetto:** per progetti che richiedono riservatezza o sono indipendenti dai progetti esistenti.
- **Requisiti regionali:** in caso di espansione in nuove regioni o per conformarsi a leggi specifiche sulla residenza dei dati e sulla privacy.

Per aggiungere un sito, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Nella pagina Siti, fai clic su Nuovo sito.
3. Completa i campi nella finestra di dialogo Nuovo sito:
    
    ![](/tableau/current/it-it/online/it-it/Img/tcm_sites_new.png)
    
    1. **Nome del sito:** nome per il sito Tableau Cloud. Il nome del sito può essere il nome della tua organizzazione o di un team specifico, ad esempio Vendite o Marketing. Fornire un nome descrittivo consente agli utenti di comprendere rapidamente lo scopo previsto del sito.
        
        - Deve essere univoco all’interno di Tableau Cloud Manager (TCM) e del pod Tableau Cloud che ospita il tenant.
        - Può contenere solo lettere Unicode, numeri e i caratteri `!@$%*.?-_,'()&/:#`.
        - Non deve superare gli 80 caratteri.
    2. **URI del sito:** l'URI (Uniform Resource Identifier) che gli utenti immettono per accedere al sito.
        
        - Deve essere univoco in tutti i pod Tableau Cloud.
        - Può contenere solo lettere (`A-Z`, `a-z`), numeri (`0-9`), trattini (`-`) o caratteri di sottolineatura (`_`).
        - Deve iniziare e terminare con una lettera o un numero.
    3. **Posizione del sito:** la regione o il pod in cui è ospitato il sito Tableau Cloud. Ti suggeriamo di selezionare la località più vicina alla tua base utenti.
    4. **Amministratore iniziale del sito:** indirizzo e-mail dell'amministratore iniziale del sito. Per accedere all'analisi e alle impostazioni del sito, aggiungi te stesso come amministratore iniziale del sito. Altri amministratori del sito possono essere aggiunti in seguito.
4. Esamina i valori e fai clic su Crea.

L'amministratore iniziale del sito riceve un'e-mail con i passaggi per accedere al sito. Per maggiori informazioni, consulta [Accedere a Tableau Cloud](https://help.tableau.com/current/online/it-it/to_signin.htm).

### Modificare l’autenticazione del sito

L'autenticazione del sito è configurabile solo dagli amministratori del sito, direttamente a livello di sito. Se sei un amministratore cloud, devi disporre anche dei privilegi di amministratore del sito per modificare le impostazioni di autenticazione. Per maggiori informazioni, consulta [Configurare l'autenticazione per i siti Tableau Cloud](https://help.tableau.com/current/online/it-it/cloud_manager_auth.htm#configure-site-auth).

### Impossibile aggiungere un nuovo sito

Quando aggiungi un sito al tenant, visualizzi l’errore seguente:

_“Impossibile creare il sito perché la capacità disponibile è insufficiente. Modifica i limiti predefiniti o personalizza i limiti cloud e riprova”._

Questo problema può verificarsi quando la capacità minima disponibile non è sufficiente per creare il nuovo sito. Ogni sito nel tenant richiede un’allocazione minima di capacità per l’esecuzione. Per risolvere questo problema, esamina la tabella per i limiti di capacità minima (definiti da Tableau) e rendi disponibile più capacità per il nuovo sito.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo di capacità</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Limite di capacità minima</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle estrazioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di estrazione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza delle sottoscrizioni</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API di pubblicazione&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concorrenza dei flussi</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API del servizio VizQL Data</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizzazioni (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Riepiloghi di Pulse (se concesso in licenza con il modello basato sulla capacità)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Per rendere disponibile più capacità, prendi in considerazione di spostare della capacità da altri siti per rendere disponibile più capacità non allocata.

1. Accedi a [Tableau Cloud Manager](https://cloudmanager.tableau.com/) come amministratore cloud.
2. Nel riquadro di navigazione a sinistra passa alla pagina Capacità.
3. Nella pagina Capacità fai clic sul pulsante Personalizza limiti sito.
4. Identifica i tipi di sito e di capacità da cui puoi ottenere capacità da rendere disponibile.
5. Immetti un valore o seleziona il pulsante FRECCIA GIÙ accanto al tipo di capacità per ridurre il limite di capacità.
6. Al termine, fai clic su Salva.

Dopo aver reso disponibile una parte della capacità personalizzando i limiti di capacità, aggiungi di nuovo il nuovo sito. Per maggiori informazioni sull’aggiunta di siti, consulta [Aggiungere, rinominare, eliminare o attivare siti](#).

## Rinominare i siti

Puoi rinominare i siti in modo che rispecchino i cambiamenti nell’organizzazione. La ridenominazione di un sito comporta l’aggiornamento dell’URI (Uniform Resource Identifier) del sito, invalidando di fatto i riferimenti al sito esistenti.

**Importante:** la modifica del nome di un sito è un processo che comporta un’interruzione del servizio e influisce sull’accesso a tutti i contenuti del sito. Dopo la modifica, chiedi agli amministratori del sito e agli utenti di aggiornare i segnalibri, le viste incorporate e le app esterne con il nuovo URI del sito.

Rinomina prima un sito di prova per comprenderne l’impatto. Il test consente di verificare il funzionamento dei collegamenti e delle app e ti offre il tempo di preparare gli utenti prima di rinominare i siti di produzione.

Per rinominare un sito, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Siti e seleziona il sito da rinominare.
3. Fai clic sul menu Azioni o sull’icona con i puntini di sospensione (**...**) e seleziona Rinomina.
4. Completa i campi nella finestra di dialogo Rinomina sito:
    
    1. **Nuovo nome del sito:** nuovo nome per il sito Tableau Cloud.
        
        - Deve essere univoco all’interno di Tableau Cloud Manager (TCM) e del pod Tableau Cloud che ospita il tenant.
        - Può contenere solo lettere Unicode, numeri e i caratteri `!@$%*.?-_,'()&/:#`.
        - Non deve superare gli 80 caratteri.
    2. **Nuovo URI del sito:** URI (Uniform Resource Identifier) che gli utenti immettono per accedere al sito. Questo URI viene aggiornato automaticamente in modo che corrisponda al nuovo nome del sito, ma puoi immettere un valore personalizzato.
        
        - Deve essere univoco in tutti i pod Tableau Cloud.
        - Può contenere solo lettere (`A-Z`, `a-z`), numeri (`0-9`), trattini (`-`) o caratteri di sottolineatura (`_`).
        - Deve iniziare e terminare con una lettera o un numero.
5. Esamina i valori e fai clic su Rinomina.

## Eliminare i siti

L'eliminazione di un sito lo disattiva immediatamente e ne pianifica l'eliminazione dopo 30 giorni. Durante questo periodo il sito risulta inaccessibile agli utenti, ma è possibile riattivarlo in qualsiasi momento entro il periodo di 30 giorni. Prima di procedere con l'eliminazione, assicurati che gli amministratori del sito abbiano comunicato ai proprietari dei contenuti di eseguire il backup di tutte le cartelle di lavoro e le origini dati necessarie. L'eliminazione del sito è irreversibile dopo il periodo di 30 giorni e tutti i contenuti pubblicati verranno rimossi definitivamente.

**Nota:** nel caso in cui elimini accidentalmente un sito, attendi fino a 24 ore per il completamento dell'operazione prima di tentare di riattivarlo.

Per eliminare un sito, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Siti e seleziona la casella di controllo accanto ai siti che desideri eliminare.
3. Fai clic sul menu Azioni o sull'icona con i puntini di sospensione (**...**) e seleziona Elimina.
4. Nella finestra di dialogo di conferma fai clic su Elimina. Viene visualizzata una notifica che indica che è prevista l'eliminazione del sito.

Una volta pianificata l'eliminazione di un sito, riflette lo stato "Eliminazione in sospeso" e viene rimosso dalla pagina siti in Cloud Manager al momento dell'eliminazione. Per visualizzare i giorni rimanenti prima dell'eliminazione, passa il mouse sull'icona delle informazioni nella colonna Stato.

![](/tableau/current/it-it/online/it-it/Img/tcm_sites_delete_info.png)

## Attivare i siti

Gli amministratori cloud possono attivare un sito per cui è pianificata l'eliminazione entro il periodo di 30 giorni per impedire la rimozione permanente e garantire la disponibilità continua.

Per attivare un sito, procedi come segue:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Passa alla pagina Siti e seleziona la casella di controllo accanto ai siti che desideri attivare.
3. Fai clic sul menu Azioni o sull'icona con i puntini di sospensione (**...**) e seleziona Attiva.
4. Nella finestra di dialogo di conferma fai clic su Attiva.

Dopo che un sito è stato attivato, riflette uno stato "Attivo" e sarà nuovamente accessibile agli utenti. L'attivazione del sito conserva tutte le cartelle di lavoro e le origini dati esistenti senza alcuna modifica.

### Attivazione degli utenti e dei ruoli sul sito

Quando si attiva un sito, viene ripristinato il ruolo che gli utenti ricoprivano prima che fosse programmata l'eliminazione del sito. Se non sono disponibili licenze sufficienti, ad esempio quando altri siti utilizzano licenze durante lo stato di sospensione, gli utenti vengono aggiunti fino all’esaurimento del numero di licenze disponibili. Tutti gli utenti rimanenti saranno utenti senza licenza sul sito.

Per concedere la licenza agli utenti interessati, modificare i limiti dei ruoli sul sito tra i siti. Per maggiori informazioni, consulta [Gestire i limiti dei ruoli sul sito](https://help.tableau.com/current/online/it-it/cloud_manager_site_role_limit.htm).