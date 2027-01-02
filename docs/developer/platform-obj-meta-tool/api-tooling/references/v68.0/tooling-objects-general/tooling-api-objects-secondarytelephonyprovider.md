---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f380dc98bdd0abc83454749b40e724a092d21b636a43daf2950160ad231bc64
title: SecondaryTelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/tooling-objects-general/tooling-api-objects-secondarytelephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-secondarytelephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0665c6674d652ec6faa72f4bd376ad4333233a30fed53a345f879dd711b6256d
products:
  - Salesforce Platform
---

# SecondaryTelephonyProvider

Represents the SIP configuration for secondary telephony providers in Agentforce Contact Center Bring Your Own Carrier (BYOC). This object is available in API version 68.0 and later.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Special Access Rules

To access SecondaryTelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### DeveloperName

- **Type**: string
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Unique name of the object in the API.

### InboundAuthEnabled

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether inbound authentication is enabled (`true`) or not (`false`).
- **Default value**: `false`

### InboundIpAllowlist

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: Allowed inbound caller ID configurations used to process incoming calls from the secondary telephony provider.

### Language

- **Type**: picklist
- **Properties**: Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: Language of the _MasterLabel_.

### MasterLabel

- **Type**: string
- **Properties**: Create, Filter, Group, idLookup, Sort, Update
- **Description**: User interface label for the secondary telephony provider. This internal label doesn’t get translated.

### TelephonyProviderId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: ID of the associated telephony provider.

  This field is a relationship field.

- **Relationship Name**: TelephonyProvider
- **Refers To**: TelephonyProvider

## Usage

Create a _SecondaryTelephonyProvider_ record for a `TelephonyProvider` record whose `TrunkType` is set to `Secondary`. Use this record to specify the provider's inbound connection settings, and enable inbound authentication when the provider requires it. To define outbound routing for a secondary provider, create a related [`ScndTelephPrvdOtbdDtl`](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/tooling-api-objects-scndtelephprvdotbddtl.md) record.
