---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4020258c5182f59e87e73b0da2b174e051510d3f3fe3f2a89d865f8fb724398f
title: MktCalcInsightObjectDef
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mktcalcinsightobjectdef.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mktcalcinsightobjectdef.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ae13db957f341cad13a11e9bd04942a7774d7c9c47ed2ce38836e3f602b1ea45
products:
  - Salesforce Platform
---
# MktCalcInsightObjectDef

Represents Calculated Insight definition such as expression.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MktCalcInsightObjectDef components have the suffix mktCalcInsightObjectDef and are stored in the mktCalcInsightObjectDefs folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

You need the Salesforce CustomizeApplication permission to access this object.

## Fields

### builderExpression

- **Type:** string
- **Required:** No
- **Description:** Reserved for internal use.

### creationType

- **Type:** CalculatedInsightCreationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Describes whether this Calculated Insight Object Definition was added was added by the customer. Valid values include: Custom.

### description

- **Type:** string
- **Required:** No
- **Description:** The description for this Calculated Insight Object Definition.

### expression

- **Type:** string
- **Required:** No
- **Description:** Required when the Calculated Insight Object Definition is for internal insight type. This is the SQL query to generate the calculated insight.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. App name for this Calculated Insight Object Definition.

### system

- **Type:** string
- **Required:** Yes
- **Description:** Required. Indicates how this calculated insight object definition was added, by the customer or by the system. Valid values are:

- Custom
- System (API version 61.0 and later)

## Declarative Metadata Sample Definition

The following is an example of a MktCalcInsightObjectDef component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MktCalcInsightObjectDef xmlns="http://soap.sforce.com/2006/04/metadata">
    <creationType>Custom</creationType>
    <description>InsightName description</description>
    <expression>SELECT COUNT(ssot__Individual__dlm.ssot__Id__c) as count__c FROM ssot__Individual__dlm</expression>
</MktCalcInsightObjectDef>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

