---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00935d43a38395b8c5725a694fb1c175780de7119095fde45406ca791d500b2a
title: Disattivare l’autenticazione automatica del client
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server/devices_connected_credentials.md
canonical_url: https://help.tableau.com/v0.0/server/it-it/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e152860aeab29770085182d261b0aeb3cfddfde2f52736d31f13874aa09e9d4
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Disattivare l’autenticazione automatica del client

Una volta che i client connessi a Tableau (ad esempio, Tableau Desktop, Tableau Mobile, Tableau Prep Builder e così via) e i token di accesso personali (PAT) accedono correttamente a Tableau Server, vengono automaticamente autenticati in futuro. Sia le sessioni client connesse che i PAT sono gestiti dai token di aggiornamento.

Per impostazione predefinita, i token di aggiornamento vengono reimpostati dopo un anno. Se un token di aggiornamento viene utilizzato per 14 giorni, scade. In qualità di amministratore del server, puoi modificare questi valori impostando le opzioni `refresh_token.absolute_expiry_in_seconds` e `refresh_token.idle_expiry_in_seconds`. Vedi [Opzioni di tsm configuration set](https://help.tableau.com/v0.0/server/it-it/cli_configuration-set_tsm.htm).

In qualità di amministratore di Tableau Server, puoi anche disabilitare l’autenticazione automatica per i client connessi. In questo caso, la scadenza della sessione è determinata esclusivamente dal comportamento della sessione di Tableau Server, che gestisce le sessioni di Web authoring. Vedi [10.Verificare la configurazione della durata della sessione](https://help.tableau.com/v0.0/server/it-it/security_harden.htm#10.). Le sessioni di Web authoring non sono considerate un “client connesso” e non utilizzano token di aggiornamento.

Per disconnettere immediatamente i client connessi da Tableau Server e richiedere agli utenti di effettuare l’accesso a ogni connessione:

1. Accedi a Tableau Server come amministratore del server.
2. Nel menu del sito, fai clic su Gestisci tutti i siti, quindi su Impostazioni > Generale.
3. In Client connessi deseleziona la casella di controllo Consenti ai client di connettersi automaticamente a Tableau Server.
4. Fai clic sul pulsante Salva nella parte superiore o inferiore della pagina.

**Nota:** questa impostazione si applica solo ai client connessi e non influisce sulla creazione e sul riscatto dei PAT.