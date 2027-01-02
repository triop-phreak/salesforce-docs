---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a3312ac7141e85bd2cffdac12e9c8ee00b23e6e11a21573d4eb3b411cbaa4101
title: ForecastingFilter
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-forecastingfilter.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-forecastingfilter.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a8b6c72b1bdda0c39f4a98253e05d676d7e7c90b2034c1586039e1ceb38e6153
products:
  - Salesforce Platform
---

# ForecastingFilter

Represents the custom filter for including or excluding data from opportunity forecasts.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ForecastingFilter components have the suffix `.forecastingFilter` and are stored in the `forecastingFilters` folder.

## Version

Introduced in API version 55.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### filterLogic

- **Type:** string
- **Required:** No
- **Description:** The logic that controls the evaluation of conditions. Only `AND` is supported. For example, `1 AND 2 AND 3`.

### forecastingCustomCategory

- **Type:** string
- **Required:** No

### forecastingType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the forecast type. Can be linked only to forecast types created in Summer ’21 and later.

### forecastingTypeSource

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the forecast type source. Can be linked only to forecast type sources created in Summer ’21 or later and with a forecast source definition with source object of 'Opportunity.'

### forecastingTypeSourceCategory

- **Type:** string
- **Required:** No

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether this component is protected (true) or unprotected (false). Protected components in a managed package can't be referenced by subscriber org customizations.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for this object, which displays in Setup. The label is in the default language locale for the organization. If there’s no default language locale, the label is in en_US.

## Declarative Metadata Sample Definition

The following is an example of a ForecastingFilter component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ForecastingFilter xmlns="http://soap.sforce.com/2006/04/metadata">
    <filterLogic>1 AND 2</filterLogic>
    <forecastingType>d</forecastingType>
    <forecastingTypeSource>d7</forecastingTypeSource>
    <masterLabel>FF_OpportunityLineItem</masterLabel>
</ForecastingFilter>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ForecastingFilter</name>
    </types>
    <version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

