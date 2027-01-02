---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9be075a99ca8235c2cbaa2ce44f5fd1f057cf1bb63f87a6069f405b6e9efeb70
title: PcmtEmssnFctrSetItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-pcmtemssnfctrsetitem.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-pcmtemssnfctrsetitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7936f8fc57cf19a2a02e6b94e13bfee756c32f890a85983cbd20f32477e81b4
products:
  - Net Zero
---

# PcmtEmssnFctrSetItem

Represents the individual emissions factors for scope 3 procurement analysis. Here, the environmentally extended input-output (EEIO) model outputs are used as the emission factors in units of tCO₂e per million spent (currency not specified). This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EconomicSector

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The name of the economic sector.

### EconomicSectorCategory

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The category of the economic sector.

### EconomicSectorCode

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The code representing the economic sector. This value is unique within the dataset, such as a North American Industry Classification System (NAICS) code.

### ExternalIdentifier

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The external identifier for the emissions factor.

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
-   **Description**: The name of the record.

### PcmtEmssnFctrSetId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The master record associated with this procurement item record. This is a relationship field.
-   **Relationship Name**: PcmtEmssnFctrSet
-   **Relationship Type**: Lookup
-   **Refers To**: PcmtEmssnFctrSet

### ReferenceDataLoadLogId

-   **Type**: reference
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The reference data load log record that's associated with the emissions factor. This field is a relationship field.
-   **Relationship Name**: ReferenceDataLoadLog
-   **Relationship Type**: Lookup
-   **Refers To**: ReferenceDataLoadLog

### Region

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The region associated with this emissions factor

### Scope3GhgCategory

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The greenhouse gas scope 3 category.
-   **Possible values**:

    -   `Business Travel`
    -   `Capital Goods`
    -   `Downstream Leased Assets`
    -   `Downstream Transportation and Distribution`
    -   `Employee Commuting`
    -   `End-of-Life Treatment of Sold Products`
    -   `Franchises`
    -   `Fuel and Energy-Related Activities`
    -   `Investments`
    -   `Processing of Sold Products`
    -   `Purchased Goods and Services`
    -   `Uncategorized`
    -   `Upstream Leased Assets`
    -   `Upstream Transportation and Distribution`
    -   `Use of Sold Products`
    -   `Waste Generated In Operations`

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

### TotScpe3EmssnPerMillionSpent

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total scope 3 emissions per million spent that’s adjusted according to the inflation rate.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [PcmtEmssnFctrSetItemFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [PcmtEmssnFctrSetItemHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.





