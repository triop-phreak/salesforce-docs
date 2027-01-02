---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a9bf5aa7cf6c9642416be3abe9b8decf9e544f3bfa98746ff54eb06909b0081
title: sapHanaSettings Entity
collection: tableau
version: next
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/next/en-gb/server/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/v0.0/server/en-gb/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9412a4e892f26c0d214fe39f74ea06c8b7004926c0d6cbbdf22b6037c534321
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Skip to main content](#main-content)

# sapHanaSettings Entity

Use the sapHanaSettings entity to configure SAML delegation for SAP HANA.

Review [Configure SAP HANA SSO](https://help.tableau.com/v0.0/server/en-gb/config_sap_hana_sso.htm) before you continue.

Use the configuration file template below to create a json file. After you have filled in the options with the appropriate values, pass the json file and apply settings with the following commands:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

If the pending changes require a server restart, the `pending-changes apply` command will display a prompt to let you know a restart will occur. This prompt displays even if the server is stopped, but in that case, there is no restart. You can suppress the prompt using the `--ignore-prompt` option, but this does not change the restart behaviour. If the changes do not require a restart, the changes are applied without a prompt. For more information, see [tsm pending-changes apply](https://help.tableau.com/v0.0/server/en-gb/cli_pending-changes.htm#pending-changes-apply).

### SAP HANA SAML settings

The settings in the template below specify the settings for Tableau Server in a SAML delegation scenario with SAP HANA.

### Configuration template

Use this template to configure trusted authentication settings.

All that are referenced in configEntities must be located on the local computer. Do not specify UNC paths.

**Important:** All entity options are case sensitive.

For more explanation about configuration files, entities and keys see [Configuration File Example](https://help.tableau.com/v0.0/server/en-gb/config_file_example.htm).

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

### Configuration file reference

This table includes all of the options that can be included with the `"gatewaySettings"` entity set.

enabled

Required.

Values: `true` or `false`

usernameFormat

Values: `username`, `domain_and_username`, or `email`

Specifies user name credential format.

usernameCase

Values: `lower`, `upper`, or `preserve`

Specifies user input name case.

certFile

Specifies file path and name for the certificate file on the local computer.

For example, `"c:\\Program Files\\Tableau\\Tableau Server\\SAML\\saml_cert.crt"`.

keyFile

Specifies file path and name for the certificate key on the local computer.

For example, `"c:\\Program Files\\Tableau\\Tableau Server\\SAML\\saml_key.der"`.