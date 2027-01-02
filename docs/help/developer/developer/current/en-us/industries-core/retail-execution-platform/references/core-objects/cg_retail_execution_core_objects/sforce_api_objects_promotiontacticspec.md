---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1cfbe2e32796f64134c27552e70fe176e2a52ce20b054232370a967654cd7680
title: PromotionTacticSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_promotiontacticspec.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_promotiontacticspec.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: eadf23ccd3aaa018a18539548ca3723d4622d115189690d430f717ab3e6fd9ff
products:
  - Consumer Goods
---
# PromotionTacticSpec

Each row represents the specification of a promotion tactic used to drive promotion tactic-related business processes.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Description of the promotion tactic specification.

### EffectiveEndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the promotion tactic specification ends.

### EffectiveStartDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the promotion tactic specification becomes effective.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsActive

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether this tactic specification is active and available for use.

### IsSyncPending

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the sync process is pending or not.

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

**Description:** A unique name for the promotion tactic specification record.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### ProcessingServiceVersion

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The version number assigned by the off-platform processing engine.

### PromotionTacticId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The associated promotion tactic.

This is a relationship field.

**Relationship Name:** PromotionTactic

**Relationship Type:** Master-Detail

**Refers To:** PromotionTactic

### ShouldSkipVersionUpdate

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** A flag used to bypass the versioning logic during a record update. By default, the value is stored as false.

### Status

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** Status of the promotion tactic specification.

### Version

**Type:** int

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The current version number of the promotion tactic specification.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[PromotionTacticSpecHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[PromotionTacticSpecOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[PromotionTacticSpecShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
