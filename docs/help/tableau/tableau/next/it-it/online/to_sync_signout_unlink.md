---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53168da9c091bff8b6e689a27c6a286e70f46e819fdc653dc40bf8afb4b59dad
title: Interrompere l’aggiornamento dei dati tramite Bridge
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbe9dc98685e493fc07d49d4555ec56a9b0d91b9241e6f7033e42aa945b7ac7f
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Interrompere l’aggiornamento dei dati tramite Bridge

Puoi interrompere l’aggiornamento dei dati tramite Tableau Bridge durante l’esecuzione di pianificazioni Bridge.

Se interrompi l’utilizzo di Bridge, le viste che dipendono da origini dati basate su Bridge non visualizzeranno più i dati e produrranno invece pagine vuote.

Le pianificazioni Bridge legacy non supportano gli aggiornamenti per le connessioni virtuali.

## Modificare il tipo di connessione di un aggiornamento per utilizzare Tableau Cloud

Per impostazione predefinita, Tableau Cloud utilizza Bridge quando per un’origine dati pubblicata esistono più connessioni dati. Più tipi di connessione dati sono origini dati che dispongono di almeno una connessione al cloud pubblico e di una connessione locale. Puoi modificare il tipo di connessione degli aggiornamenti delle estrazioni per le pianificazioni di aggiornamento Bridge in modo da utilizzare Tableau Cloud invece di Bridge.

Per cambiare il tipo di connessione:

1. Dalla scheda Connessioni dell’origine dati, fai clic su Modifica connessione.
    
    ![Nell'elenco delle connessioni dati viene visualizzata un’origine dati denominata Indicatori mondiali.](/tableau/next/it-it/online/it-it/Img/bridge_network_edit.png)
2. Per non utilizzare più Bridge come tipo di connessione di rete, scegli **Tableau Cloud**. Per utilizzare Bridge per il tipo di connessione, scegli **Rete privata**.
    
    **Nota**: devi cambiare tutte le connessioni dati relative all’origine dati impostandole sullo stesso tipo di connessione.
    
    ![La finestra di dialogo Modifica connessione dati consente di modificare una connessione dati e di scegliere tra Tableau Cloud o una rete privata.](/tableau/next/it-it/online/it-it/Img/bridge_network_edit_private.png)

## Altri articoli in questa sezione