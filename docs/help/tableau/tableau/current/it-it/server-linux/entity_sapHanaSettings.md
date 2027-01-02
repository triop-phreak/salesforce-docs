---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 359d05f46d5b7cdeccebcf665a88a56214f1f18e615b65df46dfdc9038a713c9
title: Entità sapHanaSettings
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c63be41610c7842dd6085445aec8a1ac856c5fd25017f35158755658fe81ad52
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Passa al contenuto principale](#main-content)

# Entità sapHanaSettings

Utilizza l’entità sapHanaSettings per configurare la delega SAML per SAP HANA.

Prima di continuare, esamina [Configurare l’SSO SAP HANA](https://help.tableau.com/current/server-linux/it-it/config_sap_hana_sso.htm) .

Usa il modello del file di configurazione qui sotto per creare un file json. Dopo aver compilato le opzioni con i valori appropriati, passa il file json e applica le impostazioni con i comandi seguenti:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

Se le modifiche in sospeso richiedono il riavvio del server, il comando `pending-changes apply` visualizzerà un messaggio per segnalare che verrà eseguito un riavvio. Questo messaggio viene visualizzato anche se il server è stato arrestato, ma in questo caso il riavvio non viene eseguito. Puoi eliminare la richiesta usando l’opzione `--ignore-prompt`, ma questo non modifica il comportamento del riavvio. Se le modifiche non richiedono un riavvio, vengono applicate senza visualizzare alcun messaggio. Per maggiori informazioni, consulta [tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply).

### Impostazioni SAML di SAP HANA

Nel modello seguente, le impostazioni corrispondono a quelle di Tableau Server in uno scenario di delega SAML con SAP HANA.

### Modello di configurazione

Utilizza questo modello per configurare le impostazioni di autenticazione affidabili.

Tutti gli elementi a cui si fa riferimento in configEntities devono trovarsi nel computer locale. Non specificare i percorsi UNC.

**Importante:** per tutte le opzioni di entità viene applicata la distinzione tra maiuscole e minuscole.

Per ulteriori spiegazioni sui file di configurazione, le entità e le chiavi, consulta [Esempio di file di configurazione](https://help.tableau.com/current/server-linux/it-it/config_file_example.htm).

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### Riferimento del file di configurazione

Questa tabella comprende tutte le opzioni che possono essere incluse nell’insieme di entità `"gatewaySettings"`.

enabled

Obbligatorio.

Valori: `true` o `false`

usernameFormat

Valori: `username`, `domain_and_username`, o `email`

Specifica il formato delle credenziali del nome utente.

usernameCase

Valori: `lower`, `upper`, o `preserve`

Specifica la lettera maiuscola o minuscola del nome dell’input utente.

certFile

Specifica il percorso e il nome del file del certificato nel computer locale.

Ad esempio, `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Specifica il percorso e il nome della chiave del certificato nel computer locale.

Ad esempio, `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.