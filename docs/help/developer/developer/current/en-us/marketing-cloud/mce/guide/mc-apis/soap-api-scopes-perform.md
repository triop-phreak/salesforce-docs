---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7895ae2dcc6739291bd78699f7b1952be502b617c177045ccac069f038429a5
title: Scopes for Perform Actions in SOAP API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/soap-api-scopes-perform.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes-perform.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0609e567329f2de78a3f543ed7f7bef97b58be46331f4b9284f8ffe8cfc01b4a
products:
  - Marketing Cloud Engagement
---
# Scopes for Perform Actions in SOAP API

To run a Perform action on an object with SOAP API, check which scopes your installed package requires for the target object type.

## Automation

All Perform actions require either the `automations_execute` or the `journeys_execute` scope.

## Campaign

The `start` and `stop` actions require either the `automations_execute` or the `journeys_execute` scope.

## ContentValidation

The `validate` action doesn't require any scopes.

## DataExtension

The `cleardata` action requires the `data_extensions_write` scope.

## DataExtractActivity

The `start` action requires either the `automations_execute` or the `journeys_execute` scope.

## EmailSendDefinition

The `getmaxcount` action doesn't require any scopes.

The `start` and `test` actions require the `email_send` scope.

## ExtractDefinition

The `start` action doesn't require any scopes.

## FileTransferActivity

The `start` action requires either the `automations_execute` or the `journeys_execute` scope.

Other Perform actions on this object type don't require any scopes.

## FileTrigger

Perform actions on this object type don't require any scopes.

## FilterActivity

The `start` action requires either the `automations_execute` or the `journeys_execute` scope.

## GroupDefinition

The `start` action doesn't require any scopes.

## ImportDefinition

The `continue` action doesn't require any scopes.

For the `start` action, the required scopes depend on the structure of the call.

- If `ImportDefinition.DestinationType` equals `ContactToBusinessUnitMapping` and `UpdateType` equals `AddAndUpdate`, the call requires the `contact_bu_mapping_create` scope.
- If `ImportDefinition.DestinationType` equals `ContactToBusinessUnitMapping` and `UpdateType` equals `UpdateButDoNotAdd`, the call requires the `contact_bu_mapping_delete` scope.

## MessageSendActivity

The `start` action doesn't require any scopes.

## PlatformApplication

Perform actions on this object type don't require any scopes.

## ProgramManifestTemplate

Perform actions on this object type don't require any scopes.

## QueryDefinition

The `start` action requires either the `automations_execute` or the `journeys_execute` scope.

Other Perform actions on this object type don't require any scopes.

## ReportActivity

Perform actions on this object type don't require any scopes.

## Send

Perform actions on this object type don't require any scopes.

## SmsSendActivity

The `start` action doesn't require any scopes.

## See Also

- [Scopes Required for SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/soap-api-scopes.md)
- [Authenticate Your SOAP API Calls](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/authenticate-soap-api.md)
