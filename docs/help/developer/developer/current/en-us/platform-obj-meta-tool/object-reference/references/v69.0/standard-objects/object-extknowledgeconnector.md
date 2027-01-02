---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59edfae957fbc71cf7284ac978d435b7b6ab7a667e272262e89d2c92bb925cd1
title: ExtKnowledgeConnector
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-extknowledgeconnector.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-extknowledgeconnector.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 03e8fd31e747369f72522127622b7f7b191f395b34d7f8005eeca60e38b00fef
products:
  - Salesforce Platform
---
# ExtKnowledgeConnector

Represents a connector to a third-party knowledge source for Unified Knowledge.

## Version

Introduced in API version 60.0.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Knowledge must be enabled in your org. Salesforce Knowledge users, unlike customer and partner users, must also be granted the Knowledge User feature license.

## Fields

### LastIngestionRunId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Relationship name:** LastIngestionRun
- **Relationship type:** relationship
- **Refers to:** ExtKnowledgeIngestionStatus

### LastSyncDate

- **Type:** datetime
- **Properties:** Filter, Nillable, Sort
- **Description:** Indicates when the connector last synced with the third-party knowledge source to import articles into Salesforce.

### LastSyncStatus

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort
- **Description:** Indicates the status of the connector’s last sync of articles from the third-party knowledge source into Salesforce.
- **Possible values:**
  - **articleLimitExceeded** — articleLimitExceeded — Exceeded article or version limits
  - **completed** — completed
  - **completedWithErrors** — completedWithErrors — Completed with errors
  - **ended** — ended
  - **failed** — failed
  - **initiating** — initiating — Started
  - **invalidCredentials** — invalidCredentials — Invalid credentials
  - **polling** — polling — Polling for Zoomin sync to complete
  - **queued** — queued
  - **syncing** — syncing
  - **timedOut** — timedOut — Timed Out
  - **unavailable** — unavailable — Zoomin unavailable

### Name

- **Type:** string
- **Properties:** Filter, Group, idLookup, Sort
- **Description:** The connector’s label in Unified Knowledge setup.

### NamedCredentialId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Salesforce ID of the named credential that’s used for a request. The named credential identifies the third-party system and the third-party authentication settings.

This field is a relationship field.
- **Relationship name:** NamedCredential
- **Relationship type:** relationship
- **Refers to:** [NamedCredential](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-namedcredential.html)

### PartnerConnectorIdentifier

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort

### ShouldOpenInSource

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether articles imported into Salesforce open in the third-party source from links in Salesforce.

The default value is `false`.
- **Default value:** false

## Associated Objects

This object has the following associated objects. If the API version isn't specified, they're available in the same API versions as this object. Otherwise, they're available in the specified API version.

- [ExtKnowledgeConnectorOwnerSharingRule](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-ownersharingrule.md)

- [ExtKnowledgeConnectorShare](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-share.md)

