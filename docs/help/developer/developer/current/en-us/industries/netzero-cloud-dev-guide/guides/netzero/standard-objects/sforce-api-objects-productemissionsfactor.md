---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d10f8f66e3524665439b4437ac5f145726fe125eaf1d81a19079350c7f7de91
title: ProductEmissionsFactor
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/standard-objects/sforce-api-objects-productemissionsfactor.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/sforce-api-objects-productemissionsfactor.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 632eedcf46b0e077247ef1d037e11eea27862eb3b7cc7325875184f5c5de9cdd
products:
  - Net Zero
---

# ProductEmissionsFactor

Represents information about the emissions factors used in quantifying the emissions by a product in the supply-chain. This object is available in API version 56.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### EmssnFctrDataSource

-   **Type**: textarea
-   **Properties**: Create, Nillable, Update
-   **Description**: The source of the emissions factor reference data and its description.

### EmssnFctrDataSourceType

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The type of data source of the emissions factor reference data.
-   **Possible values**:

    -   `Industry Average`
    -   `Other`
    -   `Supplier Provided`

### EmssnFctrUpdateYear

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The year in which this reference data for the emissions factor was most recently updated.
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
-   **Description**: The name of the product emissions factor.

### OwnerId

-   **Type**: reference
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: The ID of the user who owns this record. This field is a polymorphic relationship field.
-   **Relationship Name**: Owner
-   **Relationship Type**: Lookup
-   **Refers To**: Group, User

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
-   **Description**: Specifies the region within the country associated with this emissions factor.

### ShouldLockDtastUpdtForRec

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the emissions factor record can be locked from dataset updates.
-   **Default value**: `false`

### SupplierId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The supplier responsible for this product emissions factor. This field is a relationship field.
-   **Relationship Name**: Supplier
-   **Relationship Type**: Lookup
-   **Refers To**: Supplier

### TotalEmissionsValue

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The total amount of carbon emissions for each unit of measure.

### UnitOfMeasure

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The unit of measure for this product emissions factor. For custom unit of measure, if the NamespacePrefix exists then this value is _NamespacePrefix_\_custom\__DeveloperName of the SustainabilityUom object_; for example, ftPackage_custom_bundle, else this value is custom\__DeveloperName of the SustainabilityUom object_; for example, custom_bundle.
-   **Possible values**:

    -   `Each`
    -   `Gallons`
    -   `Liters`
    -   `LongTon`—Long Ton
    -   `MetricTonne`—Metric Tonne
    -   `ShortTon`—Short Ton
    -   `g`
    -   `kg`
    -   `lb`

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.



- [ProductEmissionsFactorFeed](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_feed.htm)

    - : Feed tracking is available for the object.

- [ProductEmissionsFactorHistory](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_history.htm)

    - : History is available for tracked fields of the object.



- [ProductEmissionsFactorShare](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_associated_objects_share.htm)

    - : Sharing is available for the object.

