---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: cc3bef0b4472bdd1bf4f18885b37b8809b8062075ea6250d23fa10a3fea1cef8
title: Miglioramento continuo - Schemi
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/well-architected/guides/operational-excellence-continuous-improvement-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence-continuous-improvement-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 08f65706ace28a55b182d0d58642a3cc68e55c7d8f6118b2978c81d8af1a7e2a
products:
  - Framework ben progettato
  - Architect Site Content Repo
---
# Miglioramento continuo - Schemi

Ulteriori informazioni sull'[eccellenza operativa](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html) ben progettata → [Miglioramento continuo](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/operational-excellence.html#continuous-improvement)

## Metriche operative e DORA

**Schemi**

| Dove cercare | Che bell'aspetto |
| --- | --- |
| Piattaforma \| DORA | ✅ La frequenza di distribuzione è monitorata; i team che si muovono più rapidamente si distribuiscono su richiesta, spesso più volte al giorno |
| Piattaforma \| DORA | ✅ Il lead time per le modifiche viene misurato dalla conferma del codice alla distribuzione in produzione; i lead time sub-giornalieri segnalano consegne ad alte prestazioni e sub-ora indica una capacità eccezionale |
| Piattaforma \| DORA | ✅ La percentuale di errori di modifica viene tracciata come percentuale di distribuzioni che causano incidenti di produzione che richiedono una riparazione e mantenuta costantemente bassa |
| Piattaforma \| DORA | ✅ Viene misurato il tempo di ripristino della distribuzione non riuscito; il recupero sotto un'ora indica la maturità della consegna |
| Piattaforma \| DORA | ✅ Il tasso di rielaborazione della distribuzione viene registrato come rapporto tra distribuzioni non pianificate risultanti da incidenti di produzione |
| Piattaforma \| DORA | ✅ Le metriche sono organizzate in throughput (lead time, frequenza di distribuzione, tempo di ripristino della distribuzione non riuscito) e instabilità (percentuale di errore di modifica, percentuale di rielaborazione) |
| Piattaforma \| Metriche | ✅ Le metriche DORA vengono misurate in modo continuo e con trend nel tempo, con una traiettoria di miglioramento ponderata più dei valori assoluti |
| Piattaforma \| Cruscotti digitali | ✅ Le metriche vengono tracciate nei cruscotti digitali operativi visibili a tutta l'organizzazione, creando trasparenza sulle prestazioni operative |

**Anti-schemi**

| Dove cercare | Che brutto aspetto |
| --- | --- |
| Piattaforma \| DORA | ⚠️ La bassa frequenza di distribuzione riflette il dolore di distribuzione evitato dai team, creando un circolo vizioso in cui una distribuzione poco frequente rende ogni distribuzione più rischiosa |
| Piattaforma \| DORA | ⚠️ Lead time lunghi riflettono un sovraccarico di processo eccessivo, un'automazione insufficiente o disfunzioni organizzative |
| Piattaforma \| DORA | ⚠️ Un alto tasso di errori di modifica riflette test insufficienti, convalida della distribuzione inadeguata o modifiche affrettate senza controlli di qualità adeguati |
| Piattaforma \| DORA | ⚠️ I lunghi tempi di ripristino riflettono una convalida insufficiente della distribuzione, la mancanza di ritiro automatico o la proprietà non chiara degli incidenti di produzione |
| Piattaforma \| DORA | ⚠️ Un alto tasso di rielaborazione mostra incidenti di produzione che guidano regolarmente le distribuzioni di emergenza, segnalando lacune nei test di pre-produzione, nella convalida dei rilasci o nella gestione del cambiamento |
| Piattaforma \| Metriche | ⚠️ Le metriche vengono acquisite come istantanee del momento anziché come trend nel tempo, nascondendo se le prestazioni operative stanno migliorando o peggiorando |

## Retrospettive e recensioni

**Schemi**

| Dove cercare | Che bell'aspetto |
| --- | --- |
| Piattaforma \| Processo | ✅ Le retrospettive sugli sprint si svolgono regolarmente (ogni sprint o ogni mese) creando un ritmo di riflessione piuttosto che attendere le crisi |
| Piattaforma \| Processo | ✅ Le retrospettive utilizzano formati strutturati (Inizio/Fermata/Continua, Mad/Triste/Felice, Tempistica) che incoraggiano la partecipazione e i risultati fruibili |
| Piattaforma \| Processo | ✅ I facilitatori vengono ruotati per impedire a una singola persona di dominare la discussione |
| Piattaforma \| Processo | ✅ Gli approfondimenti retrospettivi vengono convertiti in voci azioni concrete con titolari e date di completamento, generando un numero limitato di miglioramenti per sessione |
| Piattaforma \| Processo | ✅ Il completamento dell'elemento azione viene monitorato in tutte le retrospettive, tenendo i team responsabili del follow-through |
| Piattaforma \| Operazioni | ✅ I riesami operativi valutano lo stato operativo aggregato trimestralmente o mensilmente, esaminando i dati di tendenza e confrontandoli con gli obiettivi |
| Piattaforma \| Operazioni | ✅ I riesami operativi coinvolgono la dirigenza per garantire le risorse per il lavoro di miglioramento operativo che compete con lo sviluppo delle funzioni |
| Piattaforma \| Operazioni | ✅ Le revisioni includono le metriche operative: disponibilità rispetto all'obiettivo per journey, tendenze della latenza per percentile, conteggi degli incidenti per gravità con tempo medio di rilevamento e risoluzione, frequenza di distribuzione e percentuale di successo e carico operativo come pagine su chiamata e ore di fatica |

**Anti-schemi**

| Dove cercare | Che brutto aspetto |
| --- | --- |
| Piattaforma \| Processo | ⚠️ Le retrospettive attendono le crisi anziché verificarsi a ritmo regolare |
| Piattaforma \| Processo | ⚠️ Le retrospettive generano lunghe discussioni ma nessuna azione, sprecando tempo e crescendo il cinismo |
| Piattaforma \| Processo | ⚠️ Le voci azione sono definite senza titolari o date di completamento, quindi i miglioramenti vengono discussi ma mai implementati |
| Piattaforma \| Processo | ⚠️ Il completamento dell'elemento azione non viene mai tracciato nelle retrospettive, lasciando sconosciuto il follow-through |
| Piattaforma \| Operazioni | ⚠️ Le operazioni sono trattate come un lavoro di background invisibile che riceve attenzione solo durante le crisi, senza un riesame operativo regolare |
| Piattaforma \| Operazioni | ⚠️ I riesami operativi non coinvolgono la dirigenza, quindi il lavoro di miglioramento perde a favore dello sviluppo delle funzioni quando le risorse vengono allocate |

## Revisione della preparazione operativa

**Schemi**

| Dove cercare | Che bell'aspetto |
| --- | --- |
| Piattaforma \| Operazioni | ✅ I riesami della preparazione operativa valutano se le nuove funzioni o i nuovi sistemi soddisfano i requisiti operativi prima del lancio in produzione |
| Piattaforma \| Operazioni | ✅ Le revisioni vengono condotte prima del lancio in produzione di nuove soluzioni, funzionalità principali o modifiche architettoniche con implicazioni operative |
| Piattaforma \| Operazioni | ✅ I tempi di revisione sono bilanciati in modo che l'implementazione sia abbastanza completa da poter essere valutata senza che le preoccupazioni operative arrivino troppo tardi per essere risolte |
| Piattaforma \| Monitoraggio | ✅ La revisione conferma che sono state strumentate metriche sufficienti, che esistono avvisi per scenari di errore e che i cruscotti digitali mostrano lo stato di salute |
| Piattaforma \| Documentazione | ✅ La revisione conferma l'esistenza di runbook per le operazioni comuni, l'architettura è documentata per i soccorritori e le procedure di inoltro al livello superiore sono chiare |
| Piattaforma \| Distribuzione | ✅ La revisione conferma che la distribuzione viene eseguita in modo affidabile, esiste una procedura di ritiro e la distribuzione è stata convalidata in gestione temporanea |
| Piattaforma \| Prestazioni | ✅ La revisione conferma che gli obiettivi di prestazione sono convalidati sotto carico realistico, che esiste spazio per la crescita e che vengono valutati i rischi limite del governor |
| Piattaforma \| Sicurezza | ✅ Il riesame conferma che i riesami di sicurezza sono completati, che i requisiti di controllo sono soddisfatti e che il controllo dell'accesso corrisponde ai requisiti |
| Piattaforma \| Dipendenze | ✅ La revisione conferma che sono state identificate dipendenze esterne, che i partner integrazione hanno contratti sui livelli di servizio e che esiste un comportamento di fallback per gli errori delle dipendenze |
| Piattaforma \| Governance | ✅ Il lancio in produzione è bloccato al completamento della revisione, rendendo i requisiti di distribuzione delle preoccupazioni operative anziché piacevoli da avere |

**Anti-schemi**

| Dove cercare | Che brutto aspetto |
| --- | --- |
| Piattaforma \| Governance | ⚠️ Nuove funzioni vengono lanciate in produzione senza una valutazione della preparazione operativa, accumulando debiti operativi che rendono sempre più difficile l'eccellenza operativa futura |
| Piattaforma \| Operazioni | ⚠️ La revisione è condotta troppo tardi, quindi le preoccupazioni operative sembrano bloccare la distribuzione e creare pressione per saltare le correzioni |
| Piattaforma \| Governance | ⚠️ La preparazione operativa è considerata un impegno piacevole piuttosto che un requisito di distribuzione |

## Loop di feedback e cultura dell'apprendimento

**Schemi**

| Dove cercare | Che bell'aspetto |
| --- | --- |
| Piattaforma \| Cultura | ✅ La sicurezza psicologica consente una discussione onesta di problemi, errori e quasi mancanze senza paura di punizioni |
| Piattaforma \| Cultura | ✅ La sicurezza psicologica è costruita attraverso autopsie senza colpa, celebrando la scoperta dei problemi e la vulnerabilità della leadership che modella discutendo i propri errori |
| Piattaforma \| Metriche | ✅ La misurazione rende visibile lo stato operativo tramite metriche operative, tendenze degli incidenti, indicatori DORA e punteggi di soddisfazione degli utenti, abilitando la priorità oggettiva del lavoro di miglioramento |
| Piattaforma \| Operazioni | ✅ La capacità ingegneristica è deliberatamente riservata al miglioramento operativo, alla riduzione del debito tecnico e agli investimenti in attrezzature e automazione |
| Piattaforma \| Operazioni | ✅ I cicli di feedback collegano l'esperienza operativa alle decisioni di progettazione, quindi gli incidenti favoriscono i miglioramenti dell'architettura, il monitoraggio favorisce l'ottimizzazione e gli errori di distribuzione favoriscono i miglioramenti della copertura dei test |

**Anti-schemi**

| Dove cercare | Che brutto aspetto |
| --- | --- |
| Piattaforma \| Cultura | ⚠️ I team privi di sicurezza psicologica nascondono i problemi fino a renderli catastrofici, impedendo un intervento precoce |
| Piattaforma \| Operazioni | ⚠️ I team spendono tutta la capacità nelle funzioni senza tempo per il miglioramento operativo, accumulando debiti tecnici e operativi che alla fine forzano la risposta alla crisi |
| Piattaforma \| Operazioni | ⚠️ L’esperienza operativa non viene riportata nella progettazione, quindi le stesse debolezze ricorrono e le operazioni si degradano gradualmente anziché migliorare |
