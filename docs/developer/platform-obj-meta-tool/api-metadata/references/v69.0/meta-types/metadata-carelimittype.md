---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ce37300568e5293f9cf16a5b57eb826ff8d6fdae9b1b2e5f96233604de3cf8
title: CareLimitType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-carelimittype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-carelimittype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c97a783667bb3a85a93d7e719094dcef4c91a466def30618b64125d336b113d9
products:
  - Salesforce Platform
---

# CareLimitType

Defines the characteristics of limits on benefit provision.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CareLimitType components have the suffix `.careLimitType` and are stored in the `careLimitTypes` folder.

## Version

Introduced in API version 52.0.

## Fields

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type.

### limitType

- **Type:** string
- **Required:** No
- **Description:** Source of limit on benefit provision, such as a co-insurance requirement.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

Name of the limit type.

### metricType

- **Type:** CareLimitTypeMetricType (enumeration of type string)
- **Required:** No
- **Description:** Metric to be used for calculating and displaying the benefit limit, such as number of visits, amount spent, or percentage of allowed expenditure.
- **Possible values:**
  - **Amount**
  - **Money**
  - **Percentage**
  - **Text**

## Declarative Metadata Sample Definition

This is an example of a CareLimitType component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CareLimitType xmlns="http://soap.sforce.com/2006/04/metadata">
    <limitType>test</limitType>
    <masterLabel>test</masterLabel>
    <metricType>Money</metricType>
    <isProtected>false</isProtected>
</CareLimitType>
```

This is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>CareLimitType</name>
    </types>
    <version>52.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

