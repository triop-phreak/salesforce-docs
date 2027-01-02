---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ff594245e3bc221fe37b9a27fda2cc468a2781291014ea92ec9d21ea25198dfe
title: ServiceRsrcCallOutPref
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/standard-objects/sforce-api-objects-servicersrccalloutpref.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/sforce-api-objects-servicersrccalloutpref.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 80223eb47f9722e324fcec207c2ebc3a75a6bab359d0c289fde47f14074737a8
products:
  - Energy and Utilities
---

# ServiceRsrcCallOutPref

Each row represents a call out channel preferred by a service resource for emergency call outs, along with its rank in the fallback order. This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### IsActive

- **Type**: boolean
- **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
- **Description**: Indicates whether the service resource has active (yes) or not (no) call out on this channel.

The default value is `false`.

### LastReferencedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last reference date of the service resource call out preference.

### LastViewedDate

- **Type**: dateTime
- **Properties**: Filter, Nillable, Sort
- **Description**: The last view date of the service resource call out preference.

### Name

- **Type**: string
- **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description**: The name of the service resource call out preference.

### Rank

- **Type**: int
- **Properties**: Create, Filter, Group, Sort, Update
- **Description**: Specifies the rank of the preference when there are multiple preferences for a service resource call out.

### ResourceCallOutChannel

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: Specifies the call out channel that the service resource prefers for call outs.

Possible values are:

- `Email`
- `Push Notification`
- `Voice`

### ServiceResourceId

- **Type**: reference
- **Properties**: Create, Filter, Group, Sort
- **Description**: The ID of the service resource assoacited with the service resource call out preference.

This field is a relationship field.

- **Relationship Name**: ServiceResource
- **Relationship Type**: Master-detail
- **Refers To**: ServiceResource (the master object)

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

**[ServiceRsrcCallOutPrefChangeEvent](https://developer.salesforce.com/docs/platform/object-reference/references/associated-objects/sforce-api-associated-objects-change-event.html):** Change events are available for the object.
