---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec031f70f76e33dc4d2ba13c1fb486a9ee3c326ea948503c1e1afb829043e0d1
title: Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/server_repository_pgvector.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/server_repository_pgvector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7cb1d311ec6081a8f2dc3c1198508efe741eb86a7ae7c707993a755f0a6b02a3
description: Upgrade Tableau Server with an external repository for a new major PostgreSQL version.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL

A partire dalla versione 2026.3.0, Tableau Server installa servizi che richiedono un’estensione PostgreSQL open source denominata pgvector.Questa estensione deve essere installata a livello di sistema operativo del computer in cui è in esecuzione PostgreSQL e, se presente, viene abilitata in PostgreSQL dal servizio di amministrazione Tableau durante l’installazione o l’upgrade.Questo argomento illustra le eventuali operazioni da eseguire quando esegui l’installazione o l’upgrade di Tableau Server.

## Linee guida generali per eseguire l’installazione o l’upgrade di Tableau Server

Nella maggior parte degli scenari di installazione o upgrade, non sono richieste fasi o azioni aggiuntive.Le uniche volte in cui dovrai eseguire azioni speciali sono le seguenti:

- Nuove installazioni o upgrade con repository esterni che utilizzano Azure o un’installazione autonoma di PostgreSQL per il repository esterno:
    
    - Utilizzo di Azure per il repository esterno
        
        Se utilizzi Azure, devi assicurarti che l’estensione pgvector sia disponibile a livello di sistema operativo e accessibile all’elenco consentiti del server PostgreSQL prima di installare Tableau Server.Per maggiori informazioni, consulta la documentazione nel [repository GitHub open source di pgvector](https://github.com/pgvector/pgvector) e la documentazione di Azure per ulteriori dettagli.
        
        oppure
    - Utilizzo di un’istanza autonoma di PostgreSQL per il repository esterno
        
        Se utilizzi un repository esterno autonomo, le operazioni da eseguire dipendono dal tipo e dalla versione di PostgreSQL di cui disponi.Consulta la documentazione relativa alla tua specifica versione di PostgreSQL e la documentazione nel [repository GitHub open source di pgvector](https://github.com/pgvector/pgvector).

Tutti gli altri scenari di installazione e upgrade non richiedono operazioni aggiuntive.Segui la normale procedura per la tua azienda:

- [Installare e configurare Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/install_config_top.htm),
- [Installare Tableau Server con un repository PostgreSQL esterno](https://help.tableau.com/v0.0/server-linux/it-it/server_external_repo_new_install.htm)
- [Panoramica dell’aggiornamento di Tableau Server](https://help.tableau.com/v0.0/server-linux/it-it/upgrade.htm)
- [Eseguire l’upgrade di Tableau Server con repository esterno per una nuova versione principale di PostgreSQL](https://help.tableau.com/v0.0/server-linux/it-it/server_external_repo_upgrade_postgres.htm)

## Compatibilità dei prodotti

Nella tabella seguente è elencata la versione di PostgreSQL supportata con Tableau Server.Utilizza questa tabella per determinare la versione di PostgreSQL da installare per il repository esterno.

**Nota:** la versione che offre la massima compatibilità per qualsiasi versione di Tableau Server è quella principale minima o qualsiasi aggiornamento secondario.Ad esempio, se la versione minima compatibile di PostgreSQL è 17.7, la versione massima compatibile è 17.x dove <x> è uguale o superiore a 7.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Versioni di Tableau Server</th><th>Versioni minime compatibili con PostgreSQL</th></tr><tr><td><p>2022.3.0 - 2022.3.7</p><p>2023.1.0 - 2023.1.4</p></td><td>13.7</td></tr><tr><td>2022.1.17 - 2022.1.19<p>2022.3.8 - 2022.3.19</p><p>2023.1.5 - 2023.1.15</p><p>2023.3.0 - 2023.3.8</p></td><td>13.11</td></tr><tr><td>2022.3.20 - 2022.3.x<p>2023.1.16 - 2023.1.x</p><p>2023.3.9 - 2023.3.x</p></td><td>13.14</td></tr><tr><td>2024.0 - 2024.2.8</td><td>15.6</td></tr><tr><td>2024.2.9 - 2024.2.13<p>2025.1.0 - 2025.1.6</p></td><td>15.10</td></tr><tr><td>2024.2.14 - 2024.2.16<p>2025.1.7 - 2025.1.9</p></td><td>15.13</td></tr><tr><td><p>2024.2.17</p><p>2025.1.10</p><p>2025.3 - 2025.3.5</p></td><td>15.14</td></tr><tr><td>2025.3.6</td><td>15.16</td></tr><tr><td><p>2026.2.x - 2026.3.x</p></td><td>17.7</td></tr></tbody></table>

## Chi può farlo

Gli amministratori di Tableau Server possono eseguire l’upgrade e configurare Tableau Server.