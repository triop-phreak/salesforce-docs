---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c08ac0a3e4ff751db036245599e558f6aec04a81a7962562f511ef83ec73ddb
title: API di estrazione di Tableau
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/public/desktop/extracting_TDE_API.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/it-it/extracting_TDE_API.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6425806cc2264cbf94873b14d290e112ed7ad95cb9a4dddccbd1f4ef4cb3a8c0
description: Use the Tableau Hyper API to create and modify .hyper extract files programmatically.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# API Hyper di Tableau

Puoi utilizzare l’API Hyper di Tableau per creare file di estrazione `.hyper` (supportati in Tableau 10.5 e versioni successive). Utilizzando l’API Hyper è possibile creare applicazioni in grado di inserire, leggere, aggiornare ed eliminare i dati da questi file.

- Per maggiori informazioni sull’API Hyper di Tableau, consulta la [documentazione dell’API Hyper](https://help.tableau.com/current/api/hyper_api/en-us/).
- Per maggiori informazioni sul formato `.hyper`, consulta [Upgrade delle estrazioni al formato .hyper](https://help.tableau.com/v0.0/public/desktop/it-it/extracting_upgrade.htm).

Se utilizzi Tableau 10.5 e versioni successive, puoi comunque utilizzare l’[upgrade dall’API di estrazione 2.0 all’API Hyper](https://help.tableau.com/current/api/hyper_api/it-it/docs/hyper_api_upgrade.html) per creare file `.hyper`. Tuttavia, l’API Hyper fornisce più opzioni per lavorare con i file di estrazione e offre prestazioni superiori.

L’API Hyper è utilizzabile in Windows, Linux e macOS e supporta diversi linguaggi di programmazione, inclusi C++, Java, Python e .NET (C#).