---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 760495081e28e836ca75914e6d02cf6ea23ba8745bcc8877a846f66359cd836c
title: ActionPlanTemplateVersion
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-actionplantemplateversion.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-actionplantemplateversion.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 00b7d241f3710982f3623c0fc6a85838229e4ca45dccb4d84ec0bf09e0e32eb8
products:
  - Consumer Goods
---

# ActionPlanTemplateVersion

Represents the version of an action plan template. This object is available in API version 44.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The ID of the action plan template this version represents.

This is a relationship field.

**Relationship Name:** ActionPlanTemplate

**Relationship Type:** Master-Detail

**Refers To:** ActionPlanTemplate

### ActivationDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort

**Description:** The date and time at which this version became active.

### InactivationDateTime

**Type:** dateTime

**Properties:** Create, Filter, Nillable, Sort

**Description:** The date and time at which this version became inactive.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user referenced this record.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The most recent date on which a user viewed this record.

### Name

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Sort, Update

**Description:** The name of this version item.

### Status

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The action plan template version's state.

Possible values are:

-   `Draft`
-   `Obsolete`
-   `Final`
-   `ReadOnly`

### Version

**Type:** int

**Properties:** Create, Defaulted on create, Filter, Group, Sort

**Description:** The index number of this action plan template version.
