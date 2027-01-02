---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c13f1c264fc22de1d22d10fa742e1d70db8f2b8cf29289621ce4b93988a3b4e6
title: Risoluzione dei problemi relativi alle interruzioni del servizio del server RMT
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c67d750a9912c68789003f9bf16ac772fd5d2407e083272cccae7648f9239583
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi relativi alle interruzioni del servizio del server RMT

Potresti riscontrare interruzioni del servizio a causa dell’arresto periodico del server RMT. Questo avviene probabilmente perché Resource Monitoring Tool è stato configurato con account di servizio non conformi ai criteri IT interni. Molti reparti IT utilizzano strumenti di automazione che revocano i privilegi degli account ritenuti non conformi ai loro standard e sono la causa delle interruzioni del servizio.

**Soluzione temporanea:** riavvia il server RMT eseguendo `rmtadmin start -master`.

**Soluzione a lungo termine:** puoi configurare il file Resource Monitoring Tool per l’esecuzione con un account conforme ai criteri di governance interna (consigliato) o, in alternativa, collaborare con il reparto IT per ottenere un’eccezione al criterio.

## Chi può farlo

Per apportare modifiche alla configurazione e al database, è necessario essere un amministratore del computer e un amministratore di Resource Monitoring Tool.