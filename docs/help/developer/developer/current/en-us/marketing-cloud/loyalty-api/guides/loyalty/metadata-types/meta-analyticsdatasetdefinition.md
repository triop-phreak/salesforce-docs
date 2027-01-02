---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0dfba957bb08e87cbf5db4b4fe9951e62675d5171ad28811495c945bef2aeaec
title: AnalyticsDatasetDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/metadata-types/meta-analyticsdatasetdefinition.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/meta-analyticsdatasetdefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b7923a1e2e46a86b808f15467d4fab0d3ad2ead0ffaf3fa264a7e42e24f699a7
products:
  - Loyalty Management
---

# AnalyticsDatasetDefinition

Represents the datasets used for analytics, such as those in CRM Analytics and Tableau.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

AnalyticsDatasetDefinition components have the suffix `.analyticsDatasetDefinition` and are stored in the `analyticsDatasetDefinitions` folder.

## Version

AnalyticsDatasetDefinition components are available in API version 65.0 and later.

## Special Access Rules

You must enable the Loyalty Analytics permission in your org to access this metadata.

## Fields

|Field Name|Field Type|Description|
|----------|----------|-----------|
|`datasetCategory`|string|Required. The type of metric that the dataset supports.|
|`datasetName`|string|Required. Name of the dataset.|
|`masterLabel`|string|Required. A user-friendly name for the analytics dataset definition, which is defined when the metadata component is created.|
|`usageCategory`|string|Required. The category of usage that uniquely identifies an agent topic.|

## Declarative Metadata Sample Definition

The following is an example of an AnalyticsDatasetDefinition component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<AnalyticsDatasetDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <datasetCategory>1</datasetCategory>
    <datasetName>analytics</datasetName>
    <masterLabel>sample</masterLabel>
    <usageCategory>PromotionPerformanceInsights</usageCategory>
</AnalyticsDatasetDefinition>
```

The following is an example `package.xml` that references the previous definition.


```xml
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>AnalyticsDatasetDefinition</name>
    </types>
    <version>[ftest]</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

