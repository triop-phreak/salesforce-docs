---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1503cc0e7fe9ca60b5eee1f3b5eeb0b1c08eb4ffb8ce0a6647d1c4d8913880f2
title: Impostazioni richieste dell’account di servizio Esegui come
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/runas_confirm.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 738c480f003b6cd194031231b320c9fb2a9c9fd7a9a9abf93576f21204e65fb1
description: Understand the required settings and permissions for the Run As service account.
---
[Passa al contenuto principale](#main-content)

# Impostazioni richieste dell’account di servizio Esegui come

L’account servizio Esegui come ha bisogno delle autorizzazioni necessarie a modificare file e impostazioni del registro di sistema. Inoltre, poiché l’account servizio Esegui come viene utilizzato come contesto di sicurezza per il servizio di gestione delle applicazioni di Tableau Server (tabsvc), l’account deve inoltre essere provvisto dei diritti per accedere come servizio.

Tali autorizzazioni vengono impostate automaticamente quando aggiorni l’account servizio Esegui come nella configurazione di Tableau Server come descritto nell’argomento [Modificare l’account servizio Esegui come](https://help.tableau.com/v0.0/server/it-it/runas_acct.htm).

Se hai modificato l’account di servizio Esegui come, ti consigliamo di revocare le autorizzazioni per l’account precedente. Vedi [Revocare le autorizzazioni per l’account di servizio Esegui come](https://help.tableau.com/v0.0/server/it-it/runas_change.htm).

L’account utilizzato per l’account servizio Esegui come non deve essere un membro dell’account Amministratori locali o Amministratori di dominio. È invece consigliabile utilizzare un account utente di dominio che non è un amministratore per l’account servizio Esegui come. L’utilizzo di un account di dominio che non è un membro di questi gruppi di amministratori è una procedura consigliata di sicurezza e può contribuire a evitare l’accesso a determinate origini dati e cartelle. Per informazioni sulle procedure consigliate durante la creazione di un account servizio Esegui come, consulta [Creazione dell’account servizio Esegui come](https://help.tableau.com/v0.0/server/it-it/runas_acct.htm#best).

Se hai modificato di recente l’account servizio Esegui come o riscontri errori di autorizzazione, utilizza questa sezione per verificare che Tableau Server soddisfi i requisiti di autorizzazione descritti in dettaglio. Se esegui un’installazione distribuita, tutte le configurazioni dell’account servizio Esegui come devono essere uguali in tutti i nodi.

**Nota:** non nascondere i file creati dal programma di installazione di Tableau Server.

## Altri articoli in questa sezione