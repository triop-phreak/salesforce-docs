---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7516f6d6726c75512ba17e373c987e90a3d46ca8abc82fc0b80de5f80ac8fa04
title: SearchOrgWideObjectConfig
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-searchorgwideobjectconfig.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-searchorgwideobjectconfig.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f401227a5408d96467f078a1e8d7ad6b30dbb4cf231dce00cc1a8bfbaf944a0c
products:
  - Salesforce Platform
---
# SearchOrgWideObjectConfig

Represents an object in the search index. The search index contains org-wide search settings created in Search Manager. Each object in the search index includes searchable fields and fields protected by field-level security in search.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SearchOrgWideObjectConfig components have the suffix `.searchOrgWideObjectConfig` and are stored in the `searchOrgWideConfiguration` folder.

## Version

Introduced in API version 61.0.

## Special Access Rules

There are no additional access requirements that are specific to this type.

## Fields

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the configuration.

### objectReference

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the object.

### searchOrgWideFieldConfig

- **Type:** [SearchOrgWideFieldConfig[]](#searchorgwidefieldconfig-type)
- **Required:** No
- **Description:** A list of field configurations.

## SearchOrgWideFieldConfig Type

Represents the configuration in the search index for a field in an object.

### Fields

#### fieldReference

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The API name of the field.

#### isSearchable

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the field is searchable (`true`) or not (`false`). If `true`, the field is shown in search results and used to match results.

#### isSecure

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if the field is protected by field-level security in search (`true`) or not (`false`). If `true`, the search engine uses this field to match results only for users with permissions. If `false`, the search engine uses this field to match results even if the user doesn’t have permissions to view this field.

## Declarative Metadata Sample Definition

The following is an example of a SearchOrgWideObjectConfig component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SearchOrgWideObjectConfig xmlns="http://soap.sforce.com/2006/04/metadata">
    <masterLabel>CustomerLabel</masterLabel>
    <objectReference>Customer</objectReference>
    <searchOrgWideFieldConfig>
        <fieldReference>Custom_Field_1__c</fieldReference>
        <isSearchable>false</isSearchable>
        <isSecure>false</isSecure>
    </searchOrgWideFieldConfig>
    <searchOrgWideFieldConfig>
        <fieldReference>Custom_Field_2__c</fieldReference>
        <isSearchable>true</isSearchable>
        <isSecure>true</isSecure>
    </searchOrgWideFieldConfig>
</SearchOrgWideObjectConfig>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>SearchOrgWideObjectConfig</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

