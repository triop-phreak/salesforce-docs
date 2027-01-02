---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c07b663db43afd4a9edafd5ab5b6f3fb0b653f37e2e1490ffb2574da8220085
title: Eliminare i gruppi
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc8d8187c3d3acfe98a367a954b896848b4fda3b127f5b2cd497fdc6bc83dbbc
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passa al contenuto principale](#main-content)

# Eliminare i gruppi

Puoi eliminare qualsiasi gruppo dal server ad eccezione del gruppo Tutti gli utenti. Quando elimini un gruppo, gli utenti vengono rimossi dal gruppo ma non vengono eliminati dal server.

1. Accedi al sito Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra fai clic su Gruppi.
3. Nella pagina Gruppi, seleziona uno o più gruppi da eliminare.
4. Seleziona Azioni \> Elimina.
    
    ![Pagina Gruppi con due gruppi selezionati e l’azione Elimina gruppo evidenziata.](/tableau/next/it-it/server-linux/it-it/Img/groups6.png)

## Effetti dell’eliminazione di gruppi

### Gruppi in insiemi di gruppi

A partire da Tableau Server 2024.2), è possibile aggiungere gruppi agli insiemi di gruppi. Se le autorizzazioni per il contenuto dipendono da un insieme di gruppi, le funzionalità del contenuto vengono valutate quando gli utenti appartengono a tutti i gruppi dell’insieme di gruppi. Se un gruppo che appartiene a un insieme di gruppi viene eliminato, può modificare l’accesso degli utenti al contenuto di Tableau quando le autorizzazioni dei contenuti dipendono dall’insieme di gruppi.