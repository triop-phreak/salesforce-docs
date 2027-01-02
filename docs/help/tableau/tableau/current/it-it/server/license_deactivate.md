---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97749cc212a45a8da203873356a353c4b997c23b464901f6c1e24df97257023f
title: Disattivare un codice prodotto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/it-it/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29a8a3f44c2527c34b06810f0fbc2555e6f1b603f82547eed4a8a09ddf044c2d
description: Deactivate a Tableau Server product key when needed.
---
[Passa al contenuto principale](#main-content)

# Disattivare un codice prodotto

Esistono alcuni scenari in cui è necessario disattivare un codice prodotto:

- Modifica della configurazione hardware
- Modifica dei codici prodotto
- Spostamento di un codice prodotto in una nuova installazione

## Prima di iniziare

Assicurati di rimuovere i codici prodotto appropriati. Puoi visualizzare i dettagli della licenza eseguendo [Elenco licenze tsm](https://help.tableau.com/current/server/it-it/cli_licenses_tsm.htm#TSMLicenseList) nell’interfaccia della riga di comando.

1. Se il computer in cui è in esecuzione Tableau Server è stato configurato per connettersi a Internet tramite un proxy di inoltro, segui la procedura descritta nell’argomento [Configurare le operazioni del codice prodotto con il proxy di inoltro](https://help.tableau.com/current/server/it-it/activate_proxy.htm) prima di continuare.
2. Apri TSM in un browser:
    
    https://<tsm-computer-name>:8850
3. Fai clic su **Configurazione** e quindi su Gestione licenze.
    
    ![Finestra di concessione in licenza che mostra una licenza con scadenza imminente.](/tableau/current/it-it/server/it-it/Img/license_deactivate.png)
4. Seleziona il codice prodotto che desideri disattivare e quindi fai clic su Disattiva licenza.
5. Dopo avere disattivato il codice, riavvia Tableau Server.
    
    **Nota:** se nessun altro codice prodotto rimane attivato prima del riavvio, Tableau Server non verrà riavvierà in uno stato utilizzabile. In questo caso, non potrai utilizzare Tableau Server finché non attivi un nuovo codice prodotto in TSM.

1. Apri un prompt dei comandi come amministratore sul nodo iniziale (il nodo in cui è installato TSM).
2. Esegui questi comandi:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`