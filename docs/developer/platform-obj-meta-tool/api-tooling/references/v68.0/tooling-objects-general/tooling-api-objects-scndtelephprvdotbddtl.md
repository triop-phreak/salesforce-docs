---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46c3fec40a1ea6d0a3084b498c1e9de812083415325b5ee451cb02cd3dc817e2
title: ScndTelephPrvdOtbdDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-scndtelephprvdotbddtl.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-scndtelephprvdotbddtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e42e87c5f7e95df47a02c2f84c93f892fc8969aee691e4f71e26cb54d810e3b7
products:
  - Salesforce Platform
---

# ScndTelephPrvdOtbdDtl

Represents the outbound SIP routing configuration for a secondary telephony provider in Agentforce Contact Center BYOC. This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To access ScndTelephPrvdOtbdDtl, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### CustomHeader

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Custom SIP headers for outbound calls.

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Unique name of the object in the API.

### HostConfig

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Key-value pair of IP address and port. You can specify a maximum of 5 entries.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Language of the _MasterLabel_.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: User interface label for the outbound details for the secondary telephony provider. This internal label doesn’t get translated.

### OutboundAuthEnabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether outbound authentication is enabled (`true`) or not (`false`).
- **Default value**: `false`

### SecondaryTelephonyProviderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort
- **Description**: ID of the associated secondary telephony provider.

  This field is a relationship field.

- **Relationship Name**: SecondaryTelephonyProvider
- **Refers To**: SecondaryTelephonyProvider

## Usage

Use ScndTelephPrvdOtbdDtl to define the outbound routing details for a secondary telephony provider in Agentforce Contact Center BYOC. Each record is associated with one `SecondaryTelephonyProvider` record through the `SecondaryTelephonyProviderId` field. Use `HostConfig` to specify the outbound host destinations, add `CustomHeader` entries when the provider requires custom SIP headers on outbound calls, and enable outbound authentication when the provider requires it. Create the associated SecondaryTelephonyProvider record before you create its outbound detail record.
