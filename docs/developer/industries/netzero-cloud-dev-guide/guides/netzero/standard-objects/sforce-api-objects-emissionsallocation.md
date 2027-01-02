---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1579846175397c9a24f6994f842342c84c26ee674bc98a88e716de9f74f6d1e0
title: EmissionsAllocation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-emissionsallocation.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-emissionsallocation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f99ee6cdd3f29ba1f0d5593e673f8dd153880750009426fd11e1c671580e8a9d
products:
  - Net Zero
---

# EmissionsAllocation

Represents information about the emissions from a child or partner account that are allocated to an account. This object is available in API version 58.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AllocatedFromAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The child or partner account from which the emissions are allocated to the parent account. This field is a relationship field.
-   **Relationship Name**: AllocatedFromAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### AllocatedFromGhgCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the GHG category of the child or partner account from which the emissions are allocated to the parent account.
-   **Possible values**:

    -   `Business Travel`
    -   `Capital Goods`
    -   `Commercial Buildings`
    -   `Data Centers`
    -   `Downstream Leased Assets`
    -   `Downstream Transportation and Distribution`
    -   `Employee Commuting`
    -   `End-of-Life Treatment of Sold Products`
    -   `Fleet Vehicles`
    -   `Franchises`
    -   `Fuel and Energy-Related Activities`
    -   `Investments`
    -   `Private Jets`
    -   `Processing of Sold Products`
    -   `Purchased Goods and Services`
    -   `Uncategorized`
    -   `Upstream Leased Assets`
    -   `Upstream Transportation and Distribution`
    -   `Use of Sold Products`
    -   `Waste Generated`
    -   `Waste Generated In Operations`

### AllocatedFromScope

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the scope of the child or partner account from which the emissions are allocated to the parent account.
-   **Possible values**:

    -   `Scope1`—Scope 1
    -   `Scope1AndScope2`—Scope 1 and Scope 2
    -   `Scope2`—Scope 2
    -   `Scope3`—Scope 3
    -   `TotalEmissions`—Total Emissions

### AllocatedToAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The parent account to which the emissions are allocated. This field is a relationship field.
-   **Relationship Name**: AllocatedToAccount
-   **Relationship Type**: Lookup
-   **Refers To**: Account

### AllocatedToGhgCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the GHG category of the parent account to which the emissions are allocated.
-   **Possible values**:

    -   `Business Travel`
    -   `Capital Goods`
    -   `Commercial Buildings`
    -   `Data Centers`
    -   `Downstream Leased Assets`
    -   `Downstream Transportation and Distribution`
    -   `Employee Commuting`
    -   `End-of-Life Treatment of Sold Products`
    -   `Fleet Vehicles`
    -   `Franchises`
    -   `Fuel and Energy-Related Activities`
    -   `Investments`
    -   `Private Jets`
    -   `Processing of Sold Products`
    -   `Purchased Goods and Services`
    -   `Uncategorized`
    -   `Upstream Leased Assets`
    -   `Upstream Transportation and Distribution`
    -   `Use of Sold Products`
    -   `Waste Generated`
    -   `Waste Generated In Operations`

### AllocatedToScope

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the scope of the parent account to which the emissions are allocated.
-   **Possible values**:

    -   `Scope1`—Scope 1
    -   `Scope2`—Scope 2
    -   `Scope3`—Scope 3

### LastReferencedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### LastViewedDate

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record. If this value is null, this record might only have been referenced (LastReferencedDate) and not viewed.

### Name

-   **Type**: string
-   **Properties**: Create, Filter, Group, idLookup, Sort, Update
-   **Description**: The name for this energy use record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### Percentage

-   **Type**: percent
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The percentage of emissions from a child or partner account that are allocated to the parent account.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [EmissionsAllocationFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [EmissionsAllocationHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [EmissionsAllocationShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

