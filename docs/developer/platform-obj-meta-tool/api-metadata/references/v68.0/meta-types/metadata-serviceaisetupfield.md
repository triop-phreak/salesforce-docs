---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8b287c86b3cd88536157449892c045a8818e6599c812058c6aa39c5284edd629
title: ServiceAISetupField
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-serviceaisetupfield.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-serviceaisetupfield.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a60ef247f9bcb70b4058bcbd9cb69532817d0734cfee3d58221a76b31c117f0c
products:
  - Salesforce Platform
---
# ServiceAISetupField

Represents a field on cases or knowledge articles that Einstein uses to identify relevant articles in Einstein Article Recommendations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

ServiceAISetupField components have the suffix `.serviceAiSetupField` and are stored in the `serviceAiSetupFields` folder.

## Version

Introduced in API version 51.0.

## Special Access Rules

This type is available only if Einstein Article Recommendations is enabled in your org and the Main Services Agreement has been accepted.

## Fields

### entity

- **Type:** string
- **Required:** Yes
- **Description:** Required. The Case or KnowledgeArticle object for the field.

### field

- **Type:** string
- **Required:** Yes
- **Description:** Required. The API name of the field.

### fieldMappingType

- **Type:** ServiceAISetupFieldType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The field type.
- **Possible values:**
  - **CASE_DESC**
  - **CASE_SUBJ**
  - **ARTICLE_TITLE**
  - **ARTICLE_CONTENT**
  - **ARTICLE_SUMMARY**

### fieldPosition

- **Type:** int
- **Required:** Yes
- **Description:** Required. A positive number used to rank the field’s importance. The value 1 is most important; higher numbers indicate less important fields. Einstein considers fields in the order of importance.

### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. A reference to the field.

### setupDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required. A reference to the parent [ServiceAISetupDefinition.](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-serviceaisetupdefinition.md)

## Declarative Metadata Sample Definition

The following is an example of a ServiceAISetupField component.

```
<?xml version="1.0" encoding="UTF-8"?>
<ServiceAISetupField xmlns="http://soap.sforce.com/2006/04/metadata">
    <entity>Case</entity>
    <field>Subject</field>
    <fieldMappingType>CASE_SUBJ</fieldMappingType>
    <fieldPosition>1</fieldPosition>
    <name>SF16039900475920</name>
    <setupDefinition>4hQRM0000004CDK</setupDefinition>
</ServiceAISetupField>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>ServiceAISetupField</name>
    </types>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

