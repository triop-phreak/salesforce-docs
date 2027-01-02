---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b45202521e1bb4c9d9ea445ae1866a8d33bda3bfe160cb0cba167a262bc2839d
title: Si è verificato un errore nella comunicazione con il server (403)
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6a885e35f600425be58c18c8218e7774f2a7fb784619eb81de38af5281c2973
description: Resolve the server communication error 403 during trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Si è verificato un errore nella comunicazione con il server (403)

Se Tableau Server è configurato per l’autenticazione attendibile, potresti ricevere questo errore dopo avere aperto una nuova vista in un browser e tentato di tornare alle viste aperte in precedenza.

Tableau Server offre protezione contro il riutilizzo non autorizzato di sessioni VizQL tramite le [Opzioni di tsm configuration set](https://help.tableau.com/v0.0/server-linux/it-it/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, impostate su `true` per impostazione predefinita. Poiché Tableau Server è configurato per l’autenticazione attendibile, potrebbe non essere necessario abilitare questo livello di protezione. Per disattivare questa opzione, utilizza le [Opzioni di tsm configuration set](https://help.tableau.com/v0.0/server-linux/it-it/cli_configuration-set_tsm.htm) per impostare `vizqlserver.protect_sessions` su `false`. A partire dalla versione 2024.2.0, Tableau Server impedisce sempre che le sessioni VizQL vengano riutilizzate dopo la disconnessione dell’utente originale.