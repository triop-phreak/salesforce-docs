---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d85481842c1919f242d2617aff0bb435cd70da2f30b560f134157d11b595b201
title: Eliminare i gruppi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/groups_delete.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/groups_delete.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3e6825fb0dc282c416b888749af015e1261da4312fad933a17dafbaf84faef8
description: Delete groups on a Tableau site and understand the effects on users.
---
[Passa al contenuto principale](#main-content)

# Eliminare i gruppi

Puoi eliminare qualsiasi gruppo dal server ad eccezione del gruppo Tutti gli utenti. Quando elimini un gruppo, gli utenti vengono rimossi dal gruppo ma non vengono eliminati dal server.

1. Accedi al sito Tableau Server come amministratore.
2. Dal riquadro di navigazione a sinistra fai clic su Gruppi.
3. Nella pagina Gruppi, seleziona uno o più gruppi da eliminare.
4. Seleziona Azioni \> Elimina.
    
    ![Pagina Gruppi con due gruppi selezionati e l’azione Elimina gruppo evidenziata.](/tableau/current/it-it/server-linux/it-it/Img/groups6.png)

## Effetti dell’eliminazione di gruppi

### Gruppi in insiemi di gruppi

A partire da Tableau Server 2024.2), è possibile aggiungere gruppi agli insiemi di gruppi. Se le autorizzazioni per il contenuto dipendono da un insieme di gruppi, le funzionalità del contenuto vengono valutate quando gli utenti appartengono a tutti i gruppi dell’insieme di gruppi. Se un gruppo che appartiene a un insieme di gruppi viene eliminato, può modificare l’accesso degli utenti al contenuto di Tableau quando le autorizzazioni dei contenuti dipendono dall’insieme di gruppi.