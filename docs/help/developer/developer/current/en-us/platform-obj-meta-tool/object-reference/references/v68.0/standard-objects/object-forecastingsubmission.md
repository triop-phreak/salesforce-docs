---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8570b5d2a172e8e77293c08dba48cb7370e91f09dbd8b41ada771f72283a2bbe
title: ForecastingSubmission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v68.0/standard-objects/object-forecastingsubmission.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingsubmission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 57e85a029b4a3b91b7e0eac2bfc6d9d888579b0d50552ef2f8c3bb0f74f51045
products:
  - Salesforce Platform
---
# ForecastingSubmission

Represents a submitted forecast.

## Version

Introduced in API version 62.0.

## Supported Calls

`describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`

## Special Access Rules
- Available for forecast types that aren’t grouped by product family forecast.

## Fields

### EnhancedNote

- **Type:** textarea
- **Properties:** Nillable
- **Introduced:** API version 65.0

### ForecastOwnerId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the forecast owner.

This field is a relationship field.
- **Relationship name:** ForecastOwner
- **Relationship type:** relationship
- **Refers to:** [User](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-user.html)

### ForecastingGroupItemId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Reserved for future use. Forecast submissions aren't supported in forecast types with groups.
- **Relationship name:** ForecastingGroupItem
- **Relationship type:** relationship
- **Refers to:** [ForecastingGroupItem](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastinggroupitem.html)

### ForecastingTypeId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The ID of the forecast type.

This field is a relationship field.
- **Relationship name:** ForecastingType
- **Relationship type:** relationship
- **Refers to:** [ForecastingType](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-forecastingtype.html)

### IsLatest

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates if the forecast submission is the most recent submission.

The default value is `false`.
- **Default value:** false

### Name

- **Type:** string
- **Properties:** Autonumber, Defaulted on create, Filter, idLookup, Sort
- **Description:** For internal use only. ID of this record.

### Note

- **Type:** textarea
- **Properties:** Filter, Nillable, Sort
- **Description:** The note attached to the submitted forecast.

### PeriodId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the period to which the submission applies.

This field is a relationship field.
- **Relationship name:** Period
- **Relationship type:** relationship
- **Refers to:** [Period](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-period.html)

### PeriodStartDate

- **Type:** date
- **Properties:** Filter, Group, Sort
- **Description:** Indicates the start date of the forecast period.

### ProductFamily

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** Must be set to `none`. Forecast submissions aren't supported in forecast types grouped by product families.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Nillable, Restricted picklist, Sort

### SubmissionDateTime

- **Type:** datetime
- **Properties:** Filter, Sort
- **Description:** The date and time that the forecast submission was made. Calculated internally.

### Territory2Id

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the territory to forecast on.

This field is a relationship field.
- **Relationship name:** Territory2
- **Relationship type:** relationship
- **Refers to:** [Territory2](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-territory2.html)

## Usage

ForecastingSubmission is a detail object that contains the submitted item category values. Each record represents the values for a single item category. ForecastingSubmission is always used as a detail object for the submission, and inserted only as part of a transaction that includes all detail objects.

