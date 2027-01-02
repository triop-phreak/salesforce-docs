---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ed247ab2626e17fe58fa192507db64d0a22b61c2f2b0ab9136e80db1051743d
title: Eseguire la migrazione da Tableau Bridge a Private Connect in uscita
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/it-it/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d06560ba8fb747840265ff856f5744c07a0735db3640c064f70254f753386b29
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione da Tableau Bridge a Private Connect in uscita

Tableau Bridge, Data Connect e Private Connect soddisfano tutti i requisiti di sicurezza e di rete comuni quando si lavora con Tableau Cloud e i dati privati. In alcuni casi, Private Connect offre una soluzione più semplice e con una manutenzione ridotta rispetto a Tableau Bridge o Data Connect. Potresti voler aggiornare una cartella di lavoro o un'origine dati in modo che utilizzi Private Connect anziché Tableau Bridge o Data Connect. Puoi aggiornare una cartella di lavoro o un'origine dati per l'utilizzo di Private Connect modificando il nome del server di connessione (e la porta, se necessario).

## Aggiornare un'origine dati o una cartella di lavoro per l'utilizzo di una connessione privata

### Prerequisiti

Devi conoscere quanto segue:

- L’indirizzo di connessione per la connessione privata. L'amministratore del sito e l'amministratore cloud hanno accesso all'indirizzo di connessione.
- Il numero di porta per il database, se diverso da quello corrente. Il numero di porta dipende dalla configurazione del servizio endpoint in AWS e la persona che lo ha configurato (o ha interagito con la parte che lo ha configurato) deve sapere se è necessario un numero di porta diverso. Anche l'amministratore del sito e l'amministratore del cloud dovrebbero saperlo.

### Aggiorna le informazioni di connessione

1. Nel pannello di navigazione a sinistra, seleziona Esplora.
2. Accedi alla cartella di lavoro o all’origine dati pubblicata.
3. Se si tratta di un'origine dati, passa alla scheda Connessioni. Se si tratta di una cartella di lavoro, accedi alla scheda Origini dati.
4. Seleziona il menu Azioni (...) per la connessione o l'origine dati, quindi seleziona Modifica connessione.
5. Modifica il nome del server con l'indirizzo di connessione della connessione privata.
6. Cambia la porta del server con la nuova porta (se è necessaria una modifica).
7. Cambia il tipo di rete in Tableau Cloud.
8. Seleziona Salva.

### Considerazioni per le risorse con aggiornamenti delle estrazioni pianificati

- La modifica del tipo di rete da Rete privata a Tableau Cloud non comporta la modifica del tipo di rete utilizzato dalle pianificazioni di aggiornamento delle estrazioni esistenti. Se modifichi il tipo di rete per una risorsa a cui è associata una pianificazione di aggiornamenti delle estrazioni esistente, devi creare una nuova pianificazione.
- Gli aggiornamenti delle estrazioni su connessioni private vengono conteggiati ai fini degli [aggiornamenti simultanei](https://help.tableau.com/current/online/it-it/to_site_capacity.htm#site-extract-refresh-capacity), a differenza di alcuni aggiornamenti delle estrazioni con Tableau Bridge.