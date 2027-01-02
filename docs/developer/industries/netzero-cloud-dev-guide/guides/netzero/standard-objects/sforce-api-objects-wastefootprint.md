---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2213869fe6a8a0923380a45e3905466cbf9e9da2d295c5797a33bddd52bbf9be
title: WasteFootprint
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-wastefootprint.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-wastefootprint.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b3a0efb0567b7bedd0379fceb843b1ea925ee4943305119686319eff9058d410
products:
  - Net Zero
---

# WasteFootprint

Represents the volume of aggregated waste and carbon emissions from waste generated either as part of operations or during the end- of- life of a product. This object is available in API version 54.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AnnualEmssnInventoryId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The emissions inventory associated with the aggregate waste footprint emissions. This field is a relationship field.
-   **Relationship Name**: AnnualEmssnInventory
-   **Relationship Type**: Lookup
-   **Refers To**: AnnualEmssnInventory

### AuditApprovalStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The status of audit approval for this waste footprint record.
-   **Possible values**:

    -   `Approved`
    -   `Pending Approval`

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**:

### EndDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date until when the waste-usage data is sent for reporting.

### FootprintStage

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `Completed`
    -   `Data Collection`
    -   `Data Validation`
    -   `External Audit`
    -   `Internal Audit`
    -   `Waste Source Confirmation`

### GeneratedWasteDetailRecordCnt

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The number of generated waste records associated with this waste footprint record.

### IsRecordLocked

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the waste footprint record and the associated energy use records are locked for editing.
-   **Default value**: `false`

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

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

### ReportingDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date when this waste footprint record data is due to be sent to a reporting body.

### ReportingYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**:
-   **Possible values**:

    -   `2000`
    -   `2001`
    -   `2002`
    -   `2003`
    -   `2004`
    -   `2005`
    -   `2006`
    -   `2007`
    -   `2008`
    -   `2009`
    -   `2010`
    -   `2011`
    -   `2012`
    -   `2013`
    -   `2014`
    -   `2015`
    -   `2016`
    -   `2017`
    -   `2018`
    -   `2019`
    -   `2020`
    -   `2021`
    -   `2022`
    -   `2023`
    -   `2024`
    -   `2025`
    -   `2026`
    -   `2027`
    -   `2028`
    -   `2029`
    -   `2030`
    -   `2031`
    -   `2032`
    -   `2033`
    -   `2034`
    -   `2035`
    -   `2036`
    -   `2037`
    -   `2038`
    -   `2039`
    -   `2040`

### Scope1EmissionsInTco2e

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 1 emissions value that’s calculated based on scope 1 emissions from the associated generated waste records.

### Scope3EmssnSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The scope 3 emissions source record associated with the waste related to non-stationary assets, such as waste related to the end-of-life treatment of sold products. This is a relationship field.
-   **Relationship Name**: Scope3EmssnSrc
-   **Relationship Type**: Lookup
-   **Refers To**: Scope3EmssnSrc

### Scp3DnstrmEndLifeSoldPrdct

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 downstream emissions from the end-of-life treatment of sold products. This value is calculated based on the scope 3 downstream emissions from the end-of-life treatment of sold products of the associated generated waste records.

### Scp3UpstrmWstGenInOper

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The scope 3 upstream emissions from the waste generated in operations. This value is calculated based on the scope 3 upstream emissions from waste generated in operations of the associated generated waste records.

### StartDate

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date from when the waste-usage data is sent for reporting.

### StnryAssetEnvrSrcId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The stationary asset environmental source record associated with the waste related to stationary assets, such as the waste generated in operations. This is a relationship field.
-   **Relationship Name**: StnryAssetEnvrSrc
-   **Relationship Type**: Lookup
-   **Refers To**: StnryAssetEnvrSrc

### SuplScope1EmissionsInTco2e

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental scope 1 emissions value that’s added to the total scope 1 emissions.

### SuplScp3DnstrmEndLifeSoldPrdct

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental downstream scope 3 emissions from the end-of-life treatment of sold products. This value is added to the total scope 3 downstream emissions from the end-of-life treatment of sold products.

### SuplScp3UpstrmWstGenInOper

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The supplemental upstream scope 3 emissions from the waste generated in operations. This value is added to the total scope 3 upstream emissions from waste generated in operations.

### TotalWasteQuantityinTonnes

-   **Type**: double
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The total quantity of waste in tonnes that’s calculated based on the associated generated waste records.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [WasteFootprintChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm) (API Version 63.0)

    - : Change events are available for the object.

- [WasteFootprintFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [WasteFootprintHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [WasteFootprintShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

