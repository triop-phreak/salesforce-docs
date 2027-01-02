---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1b33a6cd1bbaca74143d4db7fe50ca31df630e6529826adb1b175195c5d94012
title: AccountTeamMemberPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_accountteammemberperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_accountteammemberperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 14d7ff7e0f457f8c3d885a0228d2585da390ac602c2bc86ac3577f6a249d4228
products:
  - Consumer Goods
---
# AccountTeamMemberPeriod

Each row of this object represents the assignment of a specific user to an account for a defined period. It specifies the user's role within the territory and supports substitution to ensure continuous account coverage.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AccountId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The account assigned to the user.

This is a relationship field.

**Relationship Name:** Account

**Relationship Type:** Lookup

**Refers To:** Account

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date the relationship ends.

### InternalOrganizationUnitId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The internal organization unit associated with the assignment.

This is a relationship field.

**Relationship Name:** InternalOrganizationUnit

**Relationship Type:** Lookup

**Refers To:** InternalOrganizationUnit

### IsPrimaryManager

**Type:** boolean

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** Indicates whether the user is the primary manager for the account.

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

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** ID of the record owner.

This is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### RoleInTerritory2

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** Specifies the functional role of the user, such as Sales or Service.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date the relationship becomes valid.

### SubstitutionId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The record that defines a temporary replacement for the user.

This is a relationship field.

**Relationship Name:** Substitution

**Relationship Type:** Lookup

**Refers To:** AccountTeamMemberPeriod

### SubstitutionReason

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The reason for the substitution, such as vacation, medical leave, or a temporary assignment.

### Territory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The territory associated with the account.

This is a relationship field.

**Relationship Name:** Territory2

**Relationship Type:** Lookup

**Refers To:** Territory2

### UsageType

**Type:** picklist

**Properties:** Create, Filter, Group, Restricted picklist, Sort, Update

**Description:** The business process associated with the record.

Possible values are:

-   `Trade`

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The user assigned to the account as a manager.

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[AccountTeamMemberPeriodHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[AccountTeamMemberPeriodOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[AccountTeamMemberPeriodShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
