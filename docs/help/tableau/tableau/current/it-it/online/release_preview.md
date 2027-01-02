---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47282fe2472d338fa4a3322b00718c9213d60dc7d72656269b1d211e07458a0e
title: Informazioni sull’anteprima della versione di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/it-it/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e21b60df97fbd4e415bb03e55d160a7cf0e9dd9c9552df699799c25af040784
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Passa al contenuto principale](#main-content)

# Informazioni sull’anteprima della versione di Tableau

A partire da aprile 2025, [gli amministratori cloud](https://help.tableau.com/current/online/it-it/cloud_manager_admin.htm) possono creare siti di anteprima delle versioni per valutare le modifiche funzionali nelle versioni principali di Tableau Cloud prima che vengano applicate agli ambienti di produzione. In questo argomento vengono descritti gli scenari in cui la creazione di un sito di anteprima della versione è vantaggiosa, ad esempio per i test di integrazione, la conformità e la preparazione delle versioni. Fornisce inoltre istruzioni dettagliate su come creare un sito di anteprima della versione utilizzando Tableau Cloud Manager (TCM).

**Nota:** l’anteprima della versione è disponibile esclusivamente per Tableau+. Per maggiori informazioni, consulta [Informazioni su Tableau+ Bundle](https://help.tableau.com/current/online/it-it/to_tab_plus_features.htm).

## Primi passi

Un sito di anteprima della versione consente agli amministratori e agli utenti autorizzati di valutare le nuove funzionalità e le modifiche funzionali prima degli aggiornamenti in produzione in Tableau Cloud. Questi siti sono ospitati in ambienti di anteprima dedicati a rilascio limitato e vengono aggiornati separatamente dai siti standard di Tableau Cloud. Ogni sito di anteprima creato viene conteggiato nel limite dei 50 siti concessi come parte dell'edizione di Tableau+.

Prendi in considerazione la creazione di un sito di anteprima della versione per questi scenari:

- **Test di integrazione:** metti alla prova le tue configurazioni e integrazioni uniche con la prossima versione. In questo modo puoi prepararti alle modifiche e apportare le regolazioni necessarie prima che vengano applicate ai siti di produzione.
- **Conformità:** assicurati che le pratiche e le procedure di analisi della tua organizzazione siano conformi agli standard normativi e alle politiche interne, come GxP e SOX.
- **Preparazione al rilascio:** comprendi le novità e come funzionano per sviluppare piani di comunicazione, formazione e adozione per i tuoi utenti finali.

## Comunicazioni delle nuove versioni

Gli amministratori cloud e dei siti di anteprima della versione riceveranno notifiche all'interno del prodotto nel sito di anteprima due settimane prima del rilascio e dopo il completamento dell'aggiornamento. Le notifiche includono la pianificazione provvisoria del rilascio e il collegamento alla documentazione della Guida di Tableau Cloud.

La distribuzione della versione nei siti di anteprima della versione è separata dal processo di rilascio standard di Tableau. I siti di anteprima delle versioni verranno aggiornati con il rilascio delle versioni principali con almeno due settimane di anticipo rispetto ai siti Tableau Cloud standard. Per maggiori informazioni sulle comunicazioni relative alla manutenzione di Tableau Cloud, consulta [Manutenzione del sistema Tableau Cloud](https://help.tableau.com/current/online/it-it/to_maintenance_schedule.htm).

## Creare un sito di anteprima della versione

Analogamente ad altri siti nel tenant, gli amministratori cloud possono creare un sito di anteprima della versione tramite Tableau Cloud Manager (TCM). Per creare un sito di anteprima della versione, segui questi passaggi:

1. Accedi a Tableau Cloud Manager come amministratore cloud.
2. Nella pagina Siti, seleziona Nuovo sito.
3. Nella finestra di dialogo Nuovo sito, vai a Posizione del sito e seleziona una posizione con un prefisso "Anteprima della versione" dal menu a discesa. Ad esempio, `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/it-it/online/it-it/Img/release_preview_site_location.png)
4. Completa i campi rimanenti nella finestra di dialogo, quindi seleziona Crea.

Per maggiori informazioni sulla gestione dei siti in TCM, consulta [Aggiungere, rinominare, eliminare o attivare siti](https://help.tableau.com/current/online/it-it/cloud_manager_sites.htm).

## Esplorare le modifiche alle funzioni con Tableau Release Navigator

Puoi utilizzare la dashboard di Tableau Release Navigator per esplorare le modifiche distribuite nei siti di anteprima delle versioni. Le funzionalità incluse sono visibili nella dashboard finché le modifiche non vengono applicate agli ambienti di produzione.

![](/tableau/current/it-it/online/it-it/Img/release_preview_navigator.png)

Per visualizzare le funzionalità incluse nei siti di anteprima delle versioni, esegui questa procedura:

1. Vai a [Note sulla versione di Tableau Cloud](https://help.tableau.com/current/online/it-it/whatsnew_online.htm) e scorri verso il basso fino alla dashboard di Tableau Release Navigator. Tieni presente che la tabella incorporata potrebbe avere un aspetto diverso a seconda del livello di zoom del browser. Per una migliore esperienza visiva, puoi visualizzare la dashboard completa in [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Trova \[Anteprima versione\] all'inizio della descrizione di ogni elemento per vedere le funzionalità disponibili nel sito di anteprima. Gli aggiornamenti delle anteprime della versione si trovano nella parte superiore della dashboard.
3. Per accedere alla documentazione specifica della funzione, seleziona o passa il puntatore del mouse sulla funzionalità. Verranno visualizzate delle informazioni con un collegamento all'argomento della Guida di Tableau Cloud.
    
    **Nota:** i collegamenti per le anteprime delle versioni utilizzano un URL temporaneo, ad esempio `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. Questi argomenti descrivono le funzionalità disponibili a breve e sono soggetti a modifiche. Consulta la versione corrente della Guida di Tableau per i dettagli finali delle funzionalità dopo gli aggiornamenti di produzione. Ad esempio: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.