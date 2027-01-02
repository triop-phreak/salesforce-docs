---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fb1b2708e1d3cc180b302adb3c866ee1f4eb9496bb8e1e308974de64fcfdb02
title: Eliminare i gruppi
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99cd9b023ff17427a9afb07d4a80ae06dcfec7d5a444570d898f37119b7b8751
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passa al contenuto principale](#main-content)

# Eliminare i gruppi

Puoi eliminare qualsiasi gruppo ad eccezione del gruppo Tutti gli utenti. Quando elimini un gruppo, gli utenti vengono rimossi dal gruppo ma non vengono eliminati dal sito.

1. Accedi a Tableau Cloud come amministratore del sito.
2. Dal riquadro di navigazione a sinistra fai clic su Gruppi.
3. Nella pagina Gruppi, seleziona uno o più gruppi da eliminare.
4. Seleziona Azioni \> Elimina.
    
    ![Pagina Gruppi con due gruppi selezionati e l’azione Elimina gruppo evidenziata.](/tableau/next/it-it/online/it-it/Img/groups6.png)

## Effetti dell’eliminazione di gruppi

### Gruppi con accesso su richiesta

A partire da ottobre 2023, alcuni siti possono abilitare la funzionalità di accesso su richiesta per i gruppi. Quando elimini uno o più gruppi con la funzionalità di accesso su richiesta abilitata, qualsiasi contenuto di Tableau incorporato che era accessibile agli utenti di cui non è stato eseguito il provisioning sul sito non sarà più disponibile.

### Gruppi in insiemi di gruppi

A partire da giugno 2024 (Tableau 2024.2), è possibile aggiungere gruppi agli insiemi di gruppi. Se le autorizzazioni per il contenuto dipendono da un insieme di gruppi, le funzionalità del contenuto vengono valutate quando gli utenti appartengono a tutti i gruppi dell’insieme di gruppi. Se un gruppo che appartiene a un insieme di gruppi viene eliminato, può modificare l’accesso degli utenti al contenuto di Tableau quando le autorizzazioni dei contenuti dipendono dall’insieme di gruppi.