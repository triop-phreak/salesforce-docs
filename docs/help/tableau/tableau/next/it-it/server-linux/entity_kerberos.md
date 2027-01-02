---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4a2f105102ede4524778db3a50a1653d0c9bf79a952681174173d79481c90fd
title: Entità kerberosSettings
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b474ef9c1da4c73db95b632bdc2def6c5f32d1abb40408580aa773a45fcf5681
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Passa al contenuto principale](#main-content)

# Entità kerberosSettings

Prima di configurare l’autenticazione Kerberos, esamina i [Requisiti Kerberos](https://help.tableau.com/v0.0/server-linux/it-it/kerberos_requ.htm).

Usa il modello del file di configurazione qui sotto per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, passa il file json e applica le impostazioni con i comandi seguenti:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

## Modello di configurazione

Utilizza questo modello per configurare le impostazioni di Kerberos.

**Importante:** per tutte le opzioni di entità viene applicata la distinzione tra maiuscole e minuscole.

Per ulteriori spiegazioni sui file di configurazione, le entità e le chiavi, consulta [Esempio di file di configurazione](https://help.tableau.com/v0.0/server-linux/it-it/config_file_example.htm).

Una volta completata la configurazione iniziale di Autenticazione Kerberos, utilizza la sottocategoria [tsm authentication kerberos <comandi>](https://help.tableau.com/v0.0/server-linux/it-it/cli_authentication_tsm.htm#TSMKerb) per impostare valori aggiuntivi.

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