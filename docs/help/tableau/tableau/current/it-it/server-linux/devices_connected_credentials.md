---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c82a3b815422c880f854f7b4d312de24f284193d199ca4ad1b7141267ec94548
title: Disattivare l’autenticazione automatica del client
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7507583e345dbc8f634eb9d6ec0f51b42f4dd6e3fdd742b32f603ba8c8bab6d7
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Disattivare l’autenticazione automatica del client

Una volta che i client connessi a Tableau (ad esempio, Tableau Desktop, Tableau Mobile, Tableau Prep Builder e così via) e i token di accesso personali (PAT) accedono correttamente a Tableau Server, vengono automaticamente autenticati in futuro. Sia le sessioni client connesse che i PAT sono gestiti dai token di aggiornamento.

Per impostazione predefinita, i token di aggiornamento vengono reimpostati dopo un anno. Se un token di aggiornamento viene utilizzato per 14 giorni, scade. In qualità di amministratore del server, puoi modificare questi valori impostando le opzioni `refresh_token.absolute_expiry_in_seconds` e `refresh_token.idle_expiry_in_seconds`. Vedi [Opzioni di tsm configuration set](https://help.tableau.com/current/server-linux/it-it/cli_configuration-set_tsm.htm).

In qualità di amministratore di Tableau Server, puoi anche disabilitare l’autenticazione automatica per i client connessi. In questo caso, la scadenza della sessione è determinata esclusivamente dal comportamento della sessione di Tableau Server, che gestisce le sessioni di Web authoring. Vedi [9.Verificare la configurazione della durata della sessione](https://help.tableau.com/current/server-linux/it-it/security_harden.htm#9.). Le sessioni di Web authoring non sono considerate un “client connesso” e non utilizzano token di aggiornamento.

Per disconnettere immediatamente i client connessi da Tableau Server e richiedere agli utenti di effettuare l’accesso a ogni connessione:

1. Accedi a Tableau Server come amministratore del server.
2. Nel menu del sito, fai clic su Gestisci tutti i siti, quindi su Impostazioni > Generale.
3. In Client connessi deseleziona la casella di controllo Consenti ai client di connettersi automaticamente a Tableau Server.
4. Fai clic sul pulsante Salva nella parte superiore o inferiore della pagina.

**Nota:** questa impostazione si applica solo ai client connessi e non influisce sulla creazione e sul riscatto dei PAT.