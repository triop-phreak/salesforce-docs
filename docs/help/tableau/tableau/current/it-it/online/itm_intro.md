---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3af8b781889e22c6c7adaf6e2facbb7f562246f706d9f1ce36f33212fb18af1
title: Informazioni su Advanced Management
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/itm_intro.md
canonical_url: https://help.tableau.com/current/online/it-it/itm_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 632390882d51b6de982afcc88f5c397dcb0f9883323caf4124c3c6a2842ef3f0
description: Overview of Tableau Advanced Management capabilities on Tableau Cloud.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Informazioni su Tableau Advanced Management su Tableau Cloud

**Importante:** a partire dal 16 settembre 2024, Advanced Management non sarà più disponibile come opzione aggiuntiva indipendente. Le funzionalità di Advanced Management sono disponibili solo se tale componente è stato acquistato in precedenza oppure se si acquistano determinate edizioni in licenza: Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle (disponibile per Tableau Cloud) oppure Tableau Enterprise o Tableau Server+ (disponibile per Tableau Server).

Tableau Advanced Management è una raccolta di funzionalità progettate per fornire funzionalità avanzate di sicurezza, gestibilità e scalabilità per la distribuzione di Tableau Cloud.

## Gestione licenze di Advanced Management

Advanced Management è concesso in licenza per distribuzione in Tableau Cloud insieme a Tableau Enterprise, Tableau Cloud+ o Tableau+ Bundle.

- Advanced Management può essere utilizzato solo con una distribuzione di aTableau Cloud. Per maggiori informazioni su come acquistare Advanced Management per la tua implementazione Tableau Cloud, contatta il responsabile dell’account.
- Quando Advanced Management viene rimosso o disattivato dal tuo sito, non potrai più utilizzare le funzionalità associate a Advanced Management.

## Tabella delle funzioni

La seguente tabella elenca le funzionalità incluse in Advanced Management:

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Funzionalità</th><th>Descrizione</th><th>Requisiti per l’utilizzo della funzionalità</th></tr></thead><tbody><tr><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span></td><td><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> offre una soluzione semplice per copiare o eseguire la migrazione del contenuto tra i progetti Tableau nella tua implementazione <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/cmt-intro.htm" class="xref">Informazioni su Tableau Content Migration Tool</a></p></td><td><ul><li><span class="mc-variable Variables.PT_deploy variable">Content Migration Tool</span> deve essere installato in una versione di Microsoft Windows che supporta .NET 4.6.1 (Windows 7 o successivo, Windows Server 2008R2 o successivo).</li></ul></td></tr><tr><td>Log attività</td><td>Il log attività registra gli eventi a livello di tenant e sito per ulteriori controlli e analisi. A seconda dell’evento che desideri esaminare, l’accesso ai dati avviene tramite l’API REST di Tableau Cloud Manager (TCM) o Amazon Simple Storage Service (S3). I dati vengono aggiornati in meno di 15 minuti e possono essere conservati per 365 giorni.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/activity_log_overview.htm" class="xref">Log attività</a>.</p></td><td><ul><li><p>API REST di TCM: richiede un utente Tableau con ruolo Amministratore cloud e un client in grado di effettuare chiamate API. Per maggiori informazioni, consulta la <a href="https://help.tableau.com/current/api/cloud-manager/it-it/index.html" target="_blank">panoramica dell’API REST di TCM</a>.</p></li><li><p>Amazon S3: richiede un account Amazon Web Services (AWS), un bucket Amazon S3 per la ricezione dei dati e una chiave AWS Key Management Service. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/activity_log_setup.htm" class="xref">Impostare il log attività</a>.</p></li></ul></td></tr><tr><td>Conservazione dei dati di Admin Insights</td><td>Le origini dati di Admin Insights conservano fino a 365 giorni di dati del sito.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/adminview_insights.htm" class="xref">Utilizzare Admin Insights per creare viste personalizzate</a>.</p></td><td>&nbsp;</td></tr><tr><td>Chiavi di crittografia gestite dal cliente</td><td>Le chiavi di crittografia gestite dal cliente ti offrono un ulteriore livello di sicurezza consentendoti di crittografare le estrazioni dei dati del tuo sito con una chiave specifica del sito gestita dal cliente. Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/online/it-it/to_customer_managed_encryption_keys.htm" class="xref">Chiavi di crittografia gestite dal cliente</a>.</td><td>&nbsp;</td></tr><tr><td>Capacità del sito aumentata</td><td>Insieme a <span class="mc-variable Variables.ITM_name variable">Advanced Management</span> ottieni i seguenti aumenti di capacità per i tuoi siti con licenza:<ul><li>Archiviazione fino a 5 terabyte (TB)</li><li>Dimensione file consigliata pari a 25 gigabyte (GB)</li></ul><p>Per maggiori informazioni sulla capacità del sito, consulta <a href="https://help.tableau.com/current/online/it-it/to_site_capacity.htm" class="xref">Capacità di Tableau Cloud</a>.</p></td><td>&nbsp;</td></tr></tbody></table>

## Altri articoli in questa sezione