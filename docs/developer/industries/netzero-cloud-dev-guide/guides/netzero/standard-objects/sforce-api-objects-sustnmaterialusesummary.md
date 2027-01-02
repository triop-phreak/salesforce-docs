---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1e8653b2988b9f82ea2e54abcf3bfaf5308c94e48335a2f202dd41ba92a2996
title: SustnMaterialUseSummary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-sustnmaterialusesummary.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-sustnmaterialusesummary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6dcda0cf82965231ae32e899820b571f5fa5923929633b355f4b2ddd627f1184
products:
  - Net Zero
---

# SustnMaterialUseSummary

Represents the circular economy information that a company discloses as part of ESRS E5 - Resource use and circular economy. This object is available in API version 65.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Description

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The description of the company's resource use information disclosed as part of ESRS E1 - Climate change.

### DisclsReportingPeriodId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The unique identifier of the reporting period. This field is a relationship field.
-   **Relationship Name**: DisclsReportingPeriod
-   **Refers To**: DisclsReportingPeriod

### E5AntcpFinclEffMaterialRisks

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The anticipated financial effects due to material risks and opportunities arising from resource use and circular economy-related impacts.

### E5PctBiologicalMaterials

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of biological materials and biofuels used for non-energy purposes used to manufacture the undertaking’s products and services (including packaging ) that is sustainably sourced.

### E5PctWtScndReusedRecycCmpnt

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The percentage of secondary reused or recycled components, secondary intermediary products, and secondary materials used to manufacture the company's products and services.

### E5RateRecyclableCntntProducts

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of recyclable content in products.

### E5RtRecyclableCntntPrdctPkg

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The rate of recyclable content in product packaging.

### E5WtPrdctTechBiolMaterials

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total weight of products and technical and biological materials used measured in Kg during the reporting period.

### E5WtScndReusedRecycComponents

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The absolute weight of secondary reused or recycled components, secondary intermediary products, and secondary materials, measured in Kg. It's used to manufacture the company's products and services, including packaging.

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
-   **Properties**: Autonumber, Defaulted on create, Filter, idLookup, Sort
-   **Description**: The name of the record.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Refers To**: Group, User

### SubsidiaryAccountId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The account that's identified as a subsidiary company. This field is a relationship field.
-   **Relationship Name**: SubsidiaryAccount
-   **Refers To**: Account

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

- [SustnMaterialUseSummaryChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_change_event.htm)

    - : Change events are available for the object.

- [SustnMaterialUseSummaryFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [SustnMaterialUseSummaryHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [SustnMaterialUseSummaryShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

