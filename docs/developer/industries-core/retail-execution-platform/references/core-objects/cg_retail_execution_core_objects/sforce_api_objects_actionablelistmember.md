---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dd68bd70fa6902a523d5fbf305f11725a2ec4c9532d8efc791bb97b46a3193c3
title: ActionableListMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-execution-platform/references/core-objects/cg_retail_execution_core_objects/sforce_api_objects_actionablelistmember.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-execution-platform/references/retail-execution-reference/sforce_api_objects_actionablelistmember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e804cdaac5a57f7a4c17e42346b6148ef53010ed1cc02d5e2e5fff2b16ce20d
products:
  - Consumer Goods
---
# ActionableListMember

Represents an individual actionable list item.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### ActionableListId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The actionable list that's associated with the member. This field is a relationship field.

**Relationship Name:** ActionableList

**Relationship Type:** Lookup

**Refers To:** ActionableList

### ActionableListMemberStatusId

**Type:** reference

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The status of the actionable list member. This field is a relationship field.

**Relationship Name:** ActionableListMemberStatus

**Relationship Type:** Lookup

**Refers To:** ActionableListMemberStatus

### AdditionalIdentifier

**Type:** string

**Properties:** Create, Filter, Group, idLookup, Nillable, Sort, Update

**Description:** The ID of the actionable list member record created by combining the record's actionable list ID and reference record values. Available in API version 61.0 and later.

### AssignmentStatus

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The assignment status of an actionable list member. Possible values are: Assigned Failed ToBeAssigned Unassigned

Possible values are:

-   `Assigned`
-   `Failed`
-   `ToBeAssigned`
-   `Unassigned`

### InsertOperationOnSync

**Type:** string

**Properties:** Create, Filter, Group, Nillable, Sort, Update

**Description:** The value to determine whether the insert operation is allowed or not on an actionable list when the list synchronizes with a Data Cloud segment. Valid values are: Allowed Not Allowed Available in API version 62.0 and later.

### LastReferencedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last accessed this record, a record related to this record, or a list view.

### LastViewedDate

**Type:** dateTime

**Properties:** Filter, Nillable, Sort

**Description:** The timestamp when the current user last viewed this record or list view.

### Name

**Type:** string

**Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort

**Description:** The name of the actionable list member.

### OwnerId

**Type:** reference

**Properties:** Create, Defaulted on create, Filter, Group, Sort, Update

**Description:** The owner that's associated with the actionable list member. This field is a polymorphic relationship field.

**Relationship Name:** Owner

**Relationship Type:** Lookup

**Refers To:** Group, User

### RecordStatus

**Type:** picklist

**Properties:** Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort

**Description:** The status of the actionable list member. Possible values are: Active Inactive. The default value is Active . Available in API version 61.0 and later.

Possible values are:

-   `Active`
-   `Inactive`

### ReferenceRecordId

**Type:** reference

**Properties:** Create, Filter, Group, Sort

**Description:** The record of the reference object that's associated with the member. This field is a polymorphic relationship field.

**Relationship Name:** ReferenceRecord

**Relationship Type:** Lookup

**Refers To:** Account, Asset, Case, Contact, Lead, Opportunity

### SourceRecordStatus

**Type:** picklist

**Properties:** Create, Defaulted on create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The status of the actionable list member record in the associated Data Cloud segment or other sources. Possible values are: existing new removed. The default value is new . Available in API version 61.0 and later.

Possible values are:

-   `existing`
-   `new`
-   `removed`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   **[ActionableListMemberHistory](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_history.htm)**

    History is available for tracked fields of the object.

-   **[ActionableListMemberOwnerSharingRule](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_ownersharingrule.htm)**

    Sharing rules are available for the object.

-   **[ActionableListMemberShare](https://developer.salesforce.com/docs/atlas.en-us.retail_api.meta/retail_api/sforce_api_associated_objects_share.htm)**

    Sharing is available for the object.
