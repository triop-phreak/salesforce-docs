---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a73bac9d8e8d85eeea8f5a15a602ff2cdf3063208d63be5e89470b7623673f0
title: API di estrazione di Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f58cede4a1aafc34b1f3c04aa020490d825ba76b1e74a9205d53dc545d0eb65a
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# API Hyper di Tableau

Puoi utilizzare l’API Hyper di Tableau per creare file di estrazione `.hyper` (supportati in Tableau 10.5 e versioni successive). Utilizzando l’API Hyper è possibile creare applicazioni in grado di inserire, leggere, aggiornare ed eliminare i dati da questi file.

- Per maggiori informazioni sull’API Hyper di Tableau, consulta la [documentazione dell’API Hyper](https://help.tableau.com/current/api/hyper_api/en-us/).
- Per maggiori informazioni sul formato `.hyper`, consulta [Upgrade delle estrazioni al formato .hyper](https://help.tableau.com/current/pro/desktop/it-it/extracting_upgrade.htm).

Se utilizzi Tableau 10.5 e versioni successive, puoi comunque utilizzare l’[upgrade dall’API di estrazione 2.0 all’API Hyper](https://help.tableau.com/current/api/hyper_api/it-it/docs/hyper_api_upgrade.html) per creare file `.hyper`. Tuttavia, l’API Hyper fornisce più opzioni per lavorare con i file di estrazione e offre prestazioni superiori.

L’API Hyper è utilizzabile in Windows, Linux e macOS e supporta diversi linguaggi di programmazione, inclusi C++, Java, Python e .NET (C#).