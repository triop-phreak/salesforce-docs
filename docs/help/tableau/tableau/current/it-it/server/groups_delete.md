---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01c788177e13c4456ad7a6cdb6a5990264a0ae7886886ce3ac701ef85ba8c624
title: Eliminare i gruppi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/groups_delete.md
canonical_url: https://help.tableau.com/current/server/it-it/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d3082e07883486d7c1ae803c8bb53f4f8cd873b454e7d7f67d11af3deb51d221
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passa al contenuto principale](#main-content)

# Eliminare i gruppi

Puoi eliminare qualsiasi gruppo dal server ad eccezione del gruppo Tutti gli utenti. Quando elimini un gruppo, gli utenti vengono rimossi dal gruppo ma non vengono eliminati dal server.

1. Accedi al sito Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra fai clic su Gruppi.
3. Nella pagina Gruppi, seleziona uno o più gruppi da eliminare.
4. Seleziona Azioni \> Elimina.
    
    ![Pagina Gruppi con due gruppi selezionati e l’azione Elimina gruppo evidenziata.](/tableau/current/it-it/server/it-it/Img/groups6.png)

## Effetti dell’eliminazione di gruppi

### Gruppi in insiemi di gruppi

A partire da Tableau Server 2024.2), è possibile aggiungere gruppi agli insiemi di gruppi. Se le autorizzazioni per il contenuto dipendono da un insieme di gruppi, le funzionalità del contenuto vengono valutate quando gli utenti appartengono a tutti i gruppi dell’insieme di gruppi. Se un gruppo che appartiene a un insieme di gruppi viene eliminato, può modificare l’accesso degli utenti al contenuto di Tableau quando le autorizzazioni dei contenuti dipendono dall’insieme di gruppi.