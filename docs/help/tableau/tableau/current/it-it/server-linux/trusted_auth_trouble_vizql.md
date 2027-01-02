---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c626259630ced48886e5b8c035d1dd96f687f41d5baf426cb317edbaa1c2a95e
title: Si è verificato un errore nella comunicazione con il server (403)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51704ff4ed526749d87b61ba2f7294bfb31e08ec210ae294b94896ffd4d3489d
description: Resolve the server communication error 403 during trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Si è verificato un errore nella comunicazione con il server (403)

Se Tableau Server è configurato per l’autenticazione attendibile, potresti ricevere questo errore dopo avere aperto una nuova vista in un browser e tentato di tornare alle viste aperte in precedenza.

Tableau Server offre protezione contro il riutilizzo non autorizzato di sessioni VizQL tramite le [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, impostate su `true` per impostazione predefinita. Poiché Tableau Server è configurato per l’autenticazione attendibile, potrebbe non essere necessario abilitare questo livello di protezione. Per disattivare questa opzione, utilizza le [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm) per impostare `vizqlserver.protect_sessions` su `false`. A partire dalla versione 2024.2.0, Tableau Server impedisce sempre che le sessioni VizQL vengano riutilizzate dopo la disconnessione dell’utente originale.