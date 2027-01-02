---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcdab819d78d5614c7dd53e4cf49e3a6151d710bb35b29a68011165da4c5b1fc
title: Si è verificato un errore nella comunicazione con il server (403)
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b79b29cd93a511e9e367e026a69bd08ae54ee6a3ab13f638ff0b35a8b487e357
description: Resolve the server communication error 403 during trusted authentication.
---
[Passa al contenuto principale](#main-content)

# Si è verificato un errore nella comunicazione con il server (403)

Se Tableau Server è configurato per l’autenticazione attendibile, potresti ricevere questo errore dopo avere aperto una nuova vista in un browser e tentato di tornare alle viste aperte in precedenza.

Tableau Server offre protezione contro il riutilizzo non autorizzato di sessioni VizQL tramite le [Opzioni di tsm configuration set](https://help.tableau.com/v0.0/server/it-it/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions`, impostate su `true` per impostazione predefinita. Poiché Tableau Server è configurato per l’autenticazione attendibile, potrebbe non essere necessario abilitare questo livello di protezione. Per disattivare questa opzione, utilizza le [Opzioni di tsm configuration set](https://help.tableau.com/v0.0/server/it-it/cli_configuration-set_tsm.htm) per impostare `vizqlserver.protect_sessions` su `false`. A partire dalla versione 2024.2.0, Tableau Server impedisce sempre che le sessioni VizQL vengano riutilizzate dopo la disconnessione dell’utente originale.