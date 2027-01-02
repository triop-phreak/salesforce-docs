---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a425232eaae513616682aac22d9bb73aaf01f6414e2ac61f985c3a683f54bc6
title: Entità shareProductUsageDataSettings
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/entity_usage.md
canonical_url: https://help.tableau.com/current/server/it-it/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0ec18c54f5326825affcdfe7e72aee557dabb165e14923b6b894f11afbcf75f
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Passa al contenuto principale](#main-content)

# Entità shareProductUsageDataSettings

Prima di configurare questa entità, consulta [Dati di utilizzo del prodotto](https://help.tableau.com/current/server/it-it/config_general.htm#product_data) per comprendere meglio i dati comportamentali e di utilizzo raccolti da Tableau. (I valori riservati del database non sono mai inclusi).

Usa il modello del file di configurazione qui sotto per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, passa il file json e applica le impostazioni con i comandi seguenti:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server/it-it/cli_pending-changes.htm#pending-changes-apply).

## Modello di configurazione

Usa questo modello per configurare le impostazioni dell’utilizzo del prodotto.

**Importante:** per tutte le opzioni di entità viene applicata la distinzione tra maiuscole e minuscole.

Per ulteriori spiegazioni sui file di configurazione, le entità e le chiavi, consulta [Esempio di file di configurazione](https://help.tableau.com/current/server/it-it/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Riferimento del file di configurazione

L’elenco seguente comprende tutte le opzioni che possono essere incluse nell’insieme di entità `"shareProductUsageDataSettings"`.

\_type

Valore richiesto: `shareProductUsageDataSettingsType`

enabled

Opzioni: `true`oppure `false`.

Il valore predefinito, `true`, condivide i dati di utilizzo del prodotto dal server con Tableau.