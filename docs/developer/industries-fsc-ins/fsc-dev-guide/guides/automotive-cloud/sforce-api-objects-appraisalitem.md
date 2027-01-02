---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7f46bff6587be33241cf6511f5087fb7d5b692eb51429257674503558838a4de
title: AppraisalItem
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/automotive-cloud/sforce-api-objects-appraisalitem.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/sforce-api-objects-appraisalitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7bdca45f92f3c574e3b740143db4e5cb17b0bac7660e45cb9b773f28f383d3e
products:
  - Financial Services
---

# AppraisalItem

Represents an item that is appraised, such as a vehicle or an asset. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### `Address`

-   **Type**: address
-   **Properties**: Filter, Nillable
-   **Description**: The address of the appraisal item.

### `AppraisalId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The appraisal associated with the appraisal item. This field is a relationship field.
-   **Relationship Name**: Appraisal
-   **Relationship Type**: Master-detail
-   **Refers To**: Appraisal (the master object)

### `AppraisedById`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The contact or the user that appraises the item. This field is a polymorphic relationship field.
-   **Relationship Name**: AppraisedBy
-   **Refers To**: Contact, User

### `City`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the city where the item that is appraised.

### `ConditionType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the condition of the item that is appraised. Possible values are: `Best`, `Better`, or `Good`.

### `Country`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specified the country where the item is appraised.

### `CustomerAskingValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The value of the item proposed by the customer for the appraisal.

### `ExteriorColor`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The exterior color of the item that is appraised. Possible values are: `Black`, or `Blue`.

### `FinalValue`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The final value of the appraisal item. This field is a calculated field.

### `GeocodeAccuracy`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies how precise the location data is. Possible values are:

-   `Address`
-   `Block`
-   `City`
-   `County`
-   `ExtendedZip`—Extended Zip
-   `NearAddress`—Near Address
-   `Neighborhood`
-   `State`
-   `Street`
-   `Unknown`
-   `Zip`

### `IdentificationNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The identification number of the item that is appraised.

### `InitialValue`

-   **Type**: currency
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The preliminary value for the appraisal based on provider estimates.

### `InstallDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the item is installed.

### `IsAddOnIncluded`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the item includes an add on (true) or not (false). The default value is `false`.

### `IsCustomized`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the item is customized (true) or not (false). The default value is `false`.

### `IsHandoverComplete`

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the handover is complete for the appraisal item (true) or not (false). The default value is `false`.

### `LastReferencedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed a record related to this record.

### `LastViewedDate`

-   **Type**: dateTime
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The timestamp for when the current user last viewed this record.

### `Latitude`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The latitude of the region where the item is appraised.

### `LicensePlateNumber`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The license plate number of the vehicle that is appraised.

### `Longitude`

-   **Type**: double
-   **Properties**: Create, Filter, Nillable, Sort, Update
-   **Description**: The longitude of the region where the item is appraised.

### `MakeName`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the make name of the item that is appraised. Possible values are: `Make 1`, `Make 2`, `Make 3`, or `Maruti`.

### `ManufacturedDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the item is manufactured.

### `ModelName`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the model of the item that is appraised. Possible values are:

-   `Maruti Baleno`
-   `Model 1`
-   `Model 2`
-   `Model 3`
-   `Model 4`
-   `Model 5`

### `ModelYear`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the year when the model of the item is first launched. Possible values are: `2023`, `2024`, or `2025`.

### `OwnershipType`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of ownership of the item. Possible values are: `Joint`, or `Primary`.

### `PostalCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Specifies the postal code where the item is appraised.

### `PurchaseDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The date that the item is purchased.

### `ReferenceRecordId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The existing record of the item related to the appraisal as referenced in the application, such as an Asset or Vehicle record with a serial number or a vehicle identification number. This field is a polymorphic relationship field.
-   **Relationship Name**: ReferenceRecord
-   **Refers To**: Asset, Vehicle

### `RegistrationState`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The state where the item that is appraised is registered. Possible values are:

-   `Telangana`

### `RegistrationZipCode`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The ZIP code of the item that is appraised.

### `State`

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The state of the item that is appraised.

### `StateCode`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The state code of the item that is appraised. Possible values are:

-   `TG`—Telangana

### `Street`

-   **Type**: textarea
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The street of the item that is appraised.

### `TotalAdjustmentValue`

-   **Type**: currency
-   **Properties**: Filter, Nillable, Sort
-   **Description**: The cumulative value based on all appraisal adjustments that refer to this appraisal item.

### `Trim`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The trim levels supported by the item that is appraised. Possible values are:

-   `Baleno Alpha`
-   `Baleno Delta`
-   `Trim 1`
-   `Trim 2`
-   `Trim 3`
-   `Trim 4`
-   `Trim 5`
-   `Trim 6`
-   `Trim 7`
-   `Trim 8`
-   `Trim 9`

### `Type`

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Specifies the type of item that forms the basis for the appraisal. Possible values are: `Asset`, or `Vehicle`.

### `Usage`

-   **Type**: double
-   **Properties**: Create, Filter, Sort, Update
-   **Description**: The usage of the item that is appraised.

### `UsageUnitOfMeasureId`

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The unit of measure for the usage. This field is a relationship field.
-   **Relationship Name**: UsageUnitOfMeasure
-   **Refers To**: UnitOfMeasure

### `WarrantyEndDate`

-   **Type**: date
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The end date of the warranty of the item that is appraised.

## Associated Objects

This object has the following associated objects. If the API version isn’t specified, they’re available in the same API versions as this object. Otherwise, they’re available in the specified API version and later.

-   [AppraisalItemChangeEvent](https://developer.salesforce.com/docs/atlas.en-us.industries_reference.meta/industries_reference/sforce_api_associated_objects_change_event.htm): Change events are available for the object.

