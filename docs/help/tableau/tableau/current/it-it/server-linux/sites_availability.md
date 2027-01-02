---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2f3ae08f53e0ee6fdc3a504f0a9010d585b77a8c35b9ab6651f799221c97509
title: Disponibilità del sito
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 323446cd3fefd31a9e2bae9d3150bdea8ea4d30e7709eec94222c16a86b48e3d
description: Activate or suspend a Tableau Server site.
---
[Passa al contenuto principale](#main-content)

# Disponibilità del sito

Un sito può essere sospeso o bloccato a causa di un errore di importazione del sito oppure perché un amministratore del server sceglie di sospendere il sito per un determinato periodo di tempo.

Quando un sito viene sospeso, solo l’amministratore del server può attivare il sito per renderlo nuovamente disponibile.

**Nota**: se un sito è bloccato e non puoi accedere alla pagina Siti tramite l’interfaccia Server, utilizza il comando [tsm sites unlock](https://help.tableau.com/current/server-linux/it-it/cli_sites_tsm.htm#TSMUnlock) per modificare lo stato del sito in attivo.

## Come attivare o sospendere un sito

1. Nel menu del sito, fai clic su Gestisci tutti i siti, quindi su Siti.
2. Seleziona il sito e quindi seleziona Azioni > Attiva o Sospendi.
    
    ![Un elenco di siti Tableau con un menu a discesa aperto, con l'azione “Attiva...” selezionata.](/tableau/current/it-it/server-linux/it-it/Img/sites_activate.png)