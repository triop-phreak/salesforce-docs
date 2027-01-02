---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f4fc24f4a195df0a4a4f490076239d158948b84510eb962236cde089263ec1c
title: Disattivare un codice prodotto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d4678c1699b36e8f61619fc843032dd54c01428ba40b8627cd6c1ac619be804
description: Deactivate a Tableau Server product key when needed.
---
[Passa al contenuto principale](#main-content)

# Disattivare un codice prodotto

Esistono alcuni scenari in cui è necessario disattivare un codice prodotto:

- Modifica della configurazione hardware
- Modifica dei codici prodotto
- Spostamento di un codice prodotto in una nuova installazione

## Prima di iniziare

Assicurati di rimuovere i codici prodotto appropriati. Puoi visualizzare i dettagli della licenza eseguendo [Elenco licenze tsm](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMLicenseList) nell’interfaccia della riga di comando.

1. Apri TSM in un browser:
    
    https://<tsm-computer-name>:8850
2. Fai clic su **Configurazione** e quindi su Gestione licenze.
    
    ![Finestra di concessione in licenza che mostra una licenza con scadenza imminente.](/tableau/current/it-it/server-linux/it-it/Img/license_deactivate.png)
3. Seleziona il codice prodotto che desideri disattivare e quindi fai clic su Disattiva licenza.
4. Dopo avere disattivato il codice, riavvia Tableau Server.
    
    **Nota:** se nessun altro codice prodotto rimane attivato prima del riavvio, Tableau Server non verrà riavvierà in uno stato utilizzabile. In questo caso, non potrai utilizzare Tableau Server finché non attivi un nuovo codice prodotto in TSM.

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui questi comandi:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`