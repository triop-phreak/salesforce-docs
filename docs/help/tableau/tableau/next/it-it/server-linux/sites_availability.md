---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3dc84ddacb1e173033aaeb5d0a532fdcec32a4f62f515762f692b989e13bc57
title: Disponibilità del sito
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ee1c4c5987e5662ed81c06dadc202f8bce849480a787481b5b7900a43bdef0f
description: Activate or suspend a Tableau Server site.
---
[Passa al contenuto principale](#main-content)

# Disponibilità del sito

Un sito può essere sospeso o bloccato a causa di un errore di importazione del sito oppure perché un amministratore del server sceglie di sospendere il sito per un determinato periodo di tempo.

Quando un sito viene sospeso, solo l’amministratore del server può attivare il sito per renderlo nuovamente disponibile.

**Nota**: se un sito è bloccato e non puoi accedere alla pagina Siti tramite l’interfaccia Server, utilizza il comando [tsm sites unlock](https://help.tableau.com/v0.0/server-linux/it-it/cli_sites_tsm.htm#TSMUnlock) per modificare lo stato del sito in attivo.

## Come attivare o sospendere un sito

1. Nel menu del sito, fai clic su Gestisci tutti i siti, quindi su Siti.
2. Seleziona il sito e quindi seleziona Azioni > Attiva o Sospendi.
    
    ![Un elenco di siti Tableau con un menu a discesa aperto, con l'azione “Attiva...” selezionata.](/tableau/next/it-it/server-linux/it-it/Img/sites_activate.png)