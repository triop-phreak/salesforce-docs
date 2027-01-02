---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 24b9fd1ee2bd89448e2627f8b55c559f874e45d4539b8bc5713a05488d4fcaa6
title: UserTerritory2AssociationPeriod
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_userterritory2associationperiod.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_userterritory2associationperiod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 574c653a602b7572945fbe3b8442c44fb0c41dd560da408c7ba658263e914020
products:
  - Consumer Goods
---
# UserTerritory2AssociationPeriod

Each row of this object defines a user's assignment to a specific territory for a defined period. It specifies the user's role within the territory, indicates whether they are the primary manager. Uses start and end dates to track the assignment history.

## Supported Calls

`describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `upsert()`

## Fields

### EndDate

**Type:** date

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The date when the UserTerritory2Association should be deleted. If null, the assignment is permanent.

### RoleInTerritory2

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The role the user will play in the territory when the period becomes active.

### StartDate

**Type:** date

**Properties:** Create, Filter, Group, Sort, Update

**Description:** The date when the UserTerritory2Association should be created.

### Status

**Type:** picklist

**Properties:** Filter, Group, Restricted picklist, Sort

**Description:** Pending, Active, or Completed. Status is internally set by the system via cron job transitions (PENDING to ACTIVE to COMPLETED). Users cannot modify status via API.

Possible values are:

-   `Pending`
-   `Active`
-   `Completed`

### Territory2Id

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The territory the user will be assigned to

This is a relationship field.

**Relationship Name:** Territory2

**Relationship Type:** Lookup

**Refers To:** Territory2

### UserId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The user to be assigned to the territory

This is a relationship field.

**Relationship Name:** User

**Relationship Type:** Lookup

**Refers To:** User
