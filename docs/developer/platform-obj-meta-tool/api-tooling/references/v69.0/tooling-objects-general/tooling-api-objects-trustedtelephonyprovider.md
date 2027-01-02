---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 806ede96d3091e3cc5212d30989a3122d4c69458e6ac4489ec82a28f86c576a2
title: TrustedTelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v69.0/tooling-objects-general/tooling-api-objects-trustedtelephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-trustedtelephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2cde7cf2ed17b03f5095594315ec38e9f24880da42d33c13fa09df98f1203ef0
products:
  - Salesforce Platform
---

# TrustedTelephonyProvider

Represents the mapping between an organization and its trusted telephony carrier configuration for Agentforce Contact Center BYOC. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To access TrustedTelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Unique name of the object in the API.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Language of the _MasterLabel_.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: User interface label for the trusted telephony provider. This internal label doesn’t get translated.

### ProviderCarrier

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Carrier aggregator type associated with the trusted telephony provider.

  Possible value:

  - `Bandwidth`

### TelephonyProviderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the associated telephony provider.

  This field is a relationship field.

- **Relationship Name**: TelephonyProvider
- **Refers To**: TelephonyProvider

## Usage

Create a _TrustedTelephonyProvider_ record for a `TelephonyProvider` record whose `TrunkType` is set to `Trusted`.
