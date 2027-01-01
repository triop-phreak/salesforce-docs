---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 4141a306ccaee89cf80d319f977478adb840764fa7d6acaa655cdff9ffc5a341
title: Affidabilità — Schemi
collection: architect
version: next
locale: it-it
portal_url: https://docs.salesforce.com/architect/next/it-it/well-architected/guides/reliability-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: be8a8c84ee89fa911d849b508d5c55e4b85a3161a114aa12dd94f157408e6630
products:
  - Framework ben progettato
  - Architect Site Content Repo
---
# Affidabilità — Schemi

Il pilastro Affidabilità si concentra sulla disponibilità, le prestazioni, il ripristino di emergenza e la scalabilità del sistema, in modo che le soluzioni resistano agli errori e si adattino alla domanda. Questi schemi trasformano i principi di progettazione del pilastro in pratiche concrete e riesaminabili: cosa cercare in una soluzione, che aspetto ha e gli schemi anti-schema che la minano.

## Principi di progettazione

Questi schemi mettono in pratica i principi di progettazione del pilastro Affidabilità. Leggerli insieme al [pilastro Affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.md) per informazioni complete su ciascuno di essi.

- **Distribuire il carico di lavoro**: elaborare in batch in modo che un picco di volume non esaurisca i limiti del governor.
- **Si supponga che tutto fallisca**: progettare per il fallimento di ogni dipendenza, non solo di quelle previste.
- **Creare sistemi auto-ripristinanti**: ripristinare automaticamente i guasti temporanei anziché richiedere un intervento manuale.
- **Progettare prima i requisiti** aziendali: obiettivi di disponibilità a terra e di ripristino nell'impatto sul business, non cifre arbitrarie sul tempo di attività.
- **Convalida il ripristino**: dimostra che le procedure di ripristino di emergenza funzionano prima di averne bisogno.

## Come utilizzare questi schemi

Ogni categoria abbina **modelli** (aspetto positivo) e **anti-schemi** (cosa evitare), organizzati in modo da poter rivedere una soluzione area per area. Iniziare dal risultato di affidabilità necessario:

- **Impostare o difendere obiettivi di disponibilità e latenza?** Iniziare con **Disponibilità e prestazioni** per basare gli SLO sull'impatto sul business prima di scegliere un'architettura.
- **Proteggersi dalla perdita di dati o da errori regionali?** Utilizzare il **ripristino di emergenza** per allineare le procedure di backup, failover e continuità operativa all'RPO/RTO.
- **Gestire la crescita o il carico piccante?** Utilizzare **Scalabilità** per ingrandire i carichi di lavoro e rimanere entro i limiti del governor man mano che il volume aumenta.
- **Agenti operativi nella produzione?** Utilizzare gli **schemi degli agenti** per le catene di fallback, la gestione dei timeout e il monitoraggio dello stato degli agenti.

## Categorie di schema

### [Schemi agente](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-agentic-patterns.md)
Schemi specifici dell'affidabilità per i sistemi agenti, tra cui strategie di fallback, gestione del timeout e monitoraggio dello stato degli agenti.

### [Disponibilità e prestazioni](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-availability-performance-patterns.md)
Schemi per alta disponibilità, ottimizzazione delle prestazioni, caching e gestione del carico.

### [Ripristino di emergenza](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-disaster-recovery-patterns.md)
Schemi per strategie di backup, ripristino dei dati, continuità operativa e procedure di failover.

### [Scalabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability-scalability-patterns.md)
Schemi per la scalabilità orizzontale e verticale, la gestione dei limiti del governor e la gestione della crescita.

## Risorse correlate

- [Pilastro affidabilità](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/reliability.md): i principi di progettazione e le linee guida architettoniche implementate da questi schemi
- [Affidabilità per Agentic Enterprise](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/agentic-enterprise-reliability.md) — Guida all'affidabilità per le soluzioni basate sugli agenti
- [Well-Architected Framework](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/framework.md) – come l’affidabilità si integra con gli altri pilastri
- [Patterns and Anti-Patterns](https://staging.architect.salesforce.com/docs/architect/it-it/well-architected/guide/patterns-and-anti-patterns.md) — la libreria completa di schemi in tutti i pilastri
