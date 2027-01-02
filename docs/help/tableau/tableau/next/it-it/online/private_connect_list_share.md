---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 357a77c2922707047b7d120c490efb2069cdca5908ef20ab0af7ed9cdbe87a82
title: Elencare e condividere connessioni private in uscita
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/online/private_connect_list_share.md
canonical_url: https://help.tableau.com/v0.0/online/it-it/private_connect_list_share.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56882c926bcc1d9d856af9e2e3f88598ed434b65e534243be952511e6d00a919
description: List and share private connections with creators in Tableau Cloud.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Elencare e condividere connessioni private in uscita

## Amministratore cloud

In qualità di amministratore cloud, puoi visualizzare tutte le connessioni private tramite la scheda Private Connect in Impostazioni di Tableau Cloud Manager (TCM):

- Accedi a Tableau Cloud Manager (TCM).
- Vai a Impostazioni.
- Seleziona la scheda Private Connect.

![Tabella delle connessioni private di un amministratore cloud](/tableau/next/it-it/online/it-it/Img/private_connect_cloud_admin_private_connection_table.png)

L’elenco delle connessioni private in Impostazioni di TCM include tutte le connessioni private, indipendentemente dallo stato o dall’assegnazione del sito.

Se non riesci a visualizzare la scheda Private Connect, rivolgiti al tuo responsabile account di Tableau e verifica di utilizzare Tableau Cloud con un’edizione con licenza di Enterprise o Tableau+ e di disporre di almeno una licenza per il componente aggiuntivo per endpoint Private Connect.

## Amministratore del sito

In qualità di amministratore del sito, verifica le connessioni private utilizzabili nella scheda Private Connect in Impostazioni del sito:

1. Accedi al sito Tableau Cloud.
2. Vai a Impostazioni.
3. Seleziona la scheda Private Connect.

![Tabella delle connessioni private di un amministratore del sito](/tableau/next/it-it/online/it-it/Img/private_connect_site_admin_private_connection_table.png)

Se la scheda Private Connect non è visibile o se l’elenco delle connessioni private sembra impreciso o incompleto, rivolgiti all’amministratore cloud.

## Condividere una connessione privata con utenti Creator

Gli utenti Creator necessitano dell’indirizzo di connessione della connessione privata per connettersi ai dati ospitati da AWS. Gli amministratori cloud e gli amministratori del sito ottengono l’indirizzo di connessione dalla tabella delle connessioni private e lo forniscono agli utenti Creator o al gruppo che li supporta. L’indirizzo completo viene spesso troncato a causa della lunghezza e il metodo più semplice per copiare l’indirizzo di connessione consiste nell’utilizzare il menu Azioni (...):

1. Individua la connessione privata nell’elenco delle connessioni private.
2. Seleziona Copia indirizzo di connessione nel menu Azioni (...) per copiare l’indirizzo di connessione completo negli Appunti.
3. Condividi l’indirizzo di connessione con gli utenti Creator.
    
    **Nota:** condividi l’indirizzo di connessione così com’è. Non aggiungere `https://` o altri elementi all’indirizzo.

Nelle finestre di dialogo per la connessione a cartelle di lavoro e origini dati, gli utenti Creator immettono l’indirizzo di connessione della connessione privata come qualsiasi altro nome di server. Gli utenti Creator compilano gli altri campi della finestra di dialogo della connessione (ad esempio, porta, nome del database o autenticazione) analogamente a quanto avviene nella versione normale e non privata della connessione.