---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c5483c42ea27b9f5d6d08b92b1a65055a3d7c71b9c82809f4e26c2e73a422d1
title: Entità kerberosSettings
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a433e9f772c37cae984c792edce0af44de4176a68ef0744660db2fb9b881fed9
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Passa al contenuto principale](#main-content)

# Entità kerberosSettings

Prima di configurare l’autenticazione Kerberos, esamina i [Requisiti Kerberos](https://help.tableau.com/current/server-linux/it-it/kerberos_requ.htm).

Usa il modello del file di configurazione qui sotto per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, passa il file json e applica le impostazioni con i comandi seguenti:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

## Modello di configurazione

Utilizza questo modello per configurare le impostazioni di Kerberos.

**Importante:** per tutte le opzioni di entità viene applicata la distinzione tra maiuscole e minuscole.

Per ulteriori spiegazioni sui file di configurazione, le entità e le chiavi, consulta [Esempio di file di configurazione](https://help.tableau.com/current/server-linux/it-it/config_file_example.htm).

Una volta completata la configurazione iniziale di Autenticazione Kerberos, utilizza la sottocategoria [tsm authentication kerberos <comandi>](https://help.tableau.com/current/server-linux/it-it/cli_authentication_tsm.htm#TSMKerb) per impostare valori aggiuntivi.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## Riferimento del file di configurazione

L’elenco seguente comprende tutte le opzioni che possono essere incluse nell’insieme di entità `"kerberosSettings"`.

Opzione

Valore

enabled

Opzioni: `true` oppure `false`.

Abilita l’autenticazione Kerberos.

keytabFile

Obbligatorio.

Percorso del file keytab Kerberos valido.

dBClasses

Elenco separato da virgole delle classi di database per le credenziali globali. Può essere necessario per la connessione a origini dati Cloudera.