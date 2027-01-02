---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5b31207db308965abca842b2d3def59a33c4993f4863cd5d05cf8665213b9e9c
title: SalesAgreementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-salesagreementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-salesagreementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa218c64e8c2b7280b71e614339e94a2cef6a71f350240363246ca8505c77c5e
products:
  - Salesforce Platform
---
# SalesAgreementSettings

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SalesAgreementSettings components are stored in the **salesAgreementSettings** directory. Files use the **.salesAgreementSetting** file extension.

## Fields

### actualsCalculationMode

- **Type:** ActualsCalculationMode (enumeration of type string)
- **Required:** Yes

### arePredfndStatusValOveride

- **Type:** boolean
- **Required:** No

### decimalScale

- **Type:** int
- **Required:** No

### displayedAgreementTermsMetrics

- **Type:** string
- **Required:** Yes

### displayGroups

- **Type:** [AdvAcctFrcstDisplayGroup[]](./metadata-advaccountforecastset.md#advacctfrcstdisplaygroup-type)
- **Required:** No

### futureActCalcSchedules

- **Type:** int
- **Required:** No

### isOnlyApprovalProcessUsed

- **Type:** boolean
- **Required:** Yes

### measureDefinitions

- **Type:** [AdvAcctForecastMeasureDef[]](./metadata-advaccountforecastset.md#advacctforecastmeasuredef-type)
- **Required:** No

### objectMapping

- **Type:** [ObjectMapping](#objectmapping-type)
- **Required:** No

### primaryNotifEmailAddress

- **Type:** string
- **Required:** No

### renewalPeriodDayCount

- **Type:** int
- **Required:** No

### secondaryNotifEmailAddress

- **Type:** string
- **Required:** No

### transactionGraceDay

- **Type:** int
- **Required:** No
- **Description:** The number of days after a sales agreement's end date during which late-arriving orders can still contribute to its actuals. Valid values are 0 through 90. The default value is 0. Available in API version 68.0 and later.

## ObjectMapping Type

### Fields

#### inputObject

- **Type:** string
- **Required:** Yes

#### mappingFields

- **Type:** [ObjectMappingField[]](#objectmappingfield-type)
- **Required:** No

#### outputObject

- **Type:** string
- **Required:** Yes

## ObjectMappingField Type

### Fields

#### inputField

- **Type:** string
- **Required:** Yes

#### outputField

- **Type:** string
- **Required:** Yes

