---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfc8e7e21ba976045571a29bc1689cb0684952d1480808b731dc638616f9d9a
title: TelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-telephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-telephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a7210a825a7f3f8272381565ddc4afbd80cfce39c4121e3c3eae8de3865a0d6
products:
  - Salesforce Platform
---

# TelephonyProvider

Represents the telephony provider configuration and trust settings for Agentforce Contact Center BYOC integrations. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To access TelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### Country

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort
- **Description**: Country associated with the telephony provider.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Unique name of the object in the API.

### ExternalIdentifier

- **Type**: string
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: Identifier for the external telephony provider.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Language of the _MasterLabel_.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: User interface label for the telephony provider configuration. This internal label doesn’t get translated.

### ProviderName

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: Unique name for the telephony provider.

### TrunkType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Type of trunk relationship with the provider.
- **Possible values**:

  - `Secondary`: Associates the provider with a _SecondaryTelephonyProvider_ record.
  - `Trusted`: Associates the telephony provider with a _TrustedTelephonyProvider_ record.

## Usage

Create a _TelephonyProvider_ record before you create the corresponding trusted or secondary provider configuration.
