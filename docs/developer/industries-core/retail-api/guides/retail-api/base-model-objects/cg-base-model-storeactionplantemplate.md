---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e91ab9b26af805223b2b603f2fb01a863a3ed2e797800a3110cddbc7d121d52
title: StoreActionPlanTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/base-model-objects/cg-base-model-storeactionplantemplate.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/cg-base-model-storeactionplantemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 38fe461ffb314123da2273de88063a817dc5925d3663369736ea9372f9b23430
products:
  - Consumer Goods
---

# StoreActionPlanTemplate

Associate an action plan template with a store. This object is available in API version 48.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`

## Fields

### ActionPlanTemplateId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** ID of an action plan template item that is associated with a retail store.

This is a relationship field.

**Relationship Name:** ActionPlanTemplate

**Relationship Type:** Master-Detail

**Refers To:** ActionPlanTemplate

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Final date of the association between an action plan template and a store.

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

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** Unique identifier for this association.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** Start date of the association between an action plan template and a store.

### StoreId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** ID of the retail store for which the action plan template is defined.

This is a polymorphic relationship field.

**Relationship Name:** Store

**Relationship Type:** Lookup

**Refers To:** Account, RetailLocationGroup, RetailStore
