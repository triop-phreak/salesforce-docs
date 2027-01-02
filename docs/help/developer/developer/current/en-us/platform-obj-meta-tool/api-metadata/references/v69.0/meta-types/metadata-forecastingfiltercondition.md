---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bd3cd48ad35d79cf33ad016fd7a48e0f9b45d30d156695337050f0f798e9bf61
title: ForecastingFilterCondition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-forecastingfiltercondition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-forecastingfiltercondition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9c8335659ecf7338e672764d0c62db81c5825cd8cffa63b6642e8e463e784fd2
products:
  - Salesforce Platform
---

# ForecastingFilterCondition

Represents the custom filter condition logic for including or excluding data from opportunity forecasts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ForecastingFilterCondition components have the suffix `.ForecastingFilterCondition` and are stored in the `ForecastingFilterConditions` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### colName

- **Type:** string
- **Required:** No

### fieldName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the opportunity field to be filtered.

### forecastingFilter

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the forecast filter.

### forecastingSourceDefinition

- **Type:** string
- **Required:** No
- **Description:** The ID of the forecasting source definition.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this object, which displays in Setup. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

### operation

- **Type:** FilterOperation (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The operator in the filter condition.
- **Possible values:**
  - **equals**
  - **greaterOrEqual** — greater than or equal to
  - **greaterThan**
  - **lessOrEqual** — less than or equal to
  - **lessThan**
  - **notEqual** — not equal to

### sortOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required. The index value for the condition. This value represents the condition in the `FilterLogic` field on the ForecastingFilter object. For example, `1`.

### value

- **Type:** string
- **Required:** No
- **Description:** The value of the filter condition. If multiple values are specified, they must be separated by a comma delimiter.

**note:** If you have multiple currencies enabled, and add a custom filter on a currency field as part of your forecast type definition, the corporate currency at the time the filter was created is used. If you have a single currency enabled, the absolute value is used in your filter condition.

## Declarative Metadata Sample Definition

The following is an example of a ForecastingFilterCondition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ForecastingFilterCondition xmlns="http://soap.sforce.com/2006/04/metadata">
    <colName>mostlikely</colName>
    <fieldName>Amount</fieldName>
    <forecastingFilter>d</forecastingFilter>
    <forecastingSourceDefinition>d7</forecastingSourceDefinition>
    <masterLabel>FFC_Opportunity</masterLabel>
    <operation>greaterThan</masterLabel>
    <sortOrder>1</masterLabel>
    <value>100000</value>
</ForecastingFilterCondition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ForecastingFilterCondition</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

## Usage

A forecast type can contain up to three filter conditions.

