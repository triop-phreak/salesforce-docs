---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9c288f64388973e1010983ca961476bd8cd38b6f1cce7e90d0c6e1280d729819
title: MfgProgramTemplate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mfgprogramtemplate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mfgprogramtemplate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 67a9bd14ec117807527471ca11a664100c86cbb7e8ad3c37f38577d2e4141602
products:
  - Salesforce Platform
---
# MfgProgramTemplate

Represents a definition of a program to create a program-based business. A program-based business, also known as a Manufacturing Program, enables manufacturers to drive their business models with forecasting tools and manage the end-to-end sales process efficiently.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MfgProgramTemplate components have the suffix `.mfgProgramTemplate` and are stored in the `MfgProgramTemplate` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The program-based business feature setting for Manufacturing Cloud is required to create a program template.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** The description of the manufacturing program template.

### programTemplateItems

- **Type:** [MfgProgramTemplateItem[]](#mfgprogramtemplateitem-type)
- **Required:** No
- **Description:** The list of templates associated with the manufacturing program template.

### programTemplateName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The unique identifier for the manufacturing program template.

### status

- **Type:** MfgProgramTemplateStatus (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

The status of the manufacturing program template.

Values are:

The default value is `Active`.
- **Possible values:**
  - **Active**
  - **Draft**
  - **Inactive**

## MfgProgramTemplateItem Type

A program template item defines each of the templates associated with a manufacturing program. A template item includes program details, such as a data transformation type and a display order. Transformation type is the method to forecast business visibility to manufacturers.

### Fields

#### advAccountForecastSet

- **Type:** string
- **Required:** No
- **Description:** The forecast set associated with the transformation.

#### contextDefinition

- **Type:** string
- **Required:** No
- **Description:** The context definition that defines how data is mapped and transformed to the target, such as an opportunity or account.

#### description

- **Type:** string
- **Required:** No
- **Description:** The description of the manufacturing program template item.

#### sourceContextMappingName

- **Type:** string
- **Required:** No
- **Description:** The context mapping that defines how data is mapped from a list of facts(Input Data) to create structured information.

#### targetContextMappingName

- **Type:** string
- **Required:** No
- **Description:** The context mapping that defines how the structured data is saved to the target, such as an opportunity or sales agreement.

#### templateItemName

- **Type:** string
- **Required:** Yes
- **Description:** Required.

The name of the manufacturing program template item.

#### transformationDisplayOrder

- **Type:** int
- **Required:** Yes
- **Description:** Required.

The display order of the transformation in the manufacturing program template.

#### transformationType

- **Type:** MfgProgramTransformationType (enumeration of type string)
- **Required:** Yes
- **Description:** Required.

Specifies the type of transformation.

Values are:
- **Possible values:**
  - **BusinessTransformation**
  - **ForecastSetRelation**

## Declarative Metadata Sample Definition

The following is an example of a MfgProgramTemplate component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MfgProgramTemplate xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
     <description>Program Template</description>
     <programTemplateItems>
         <templateItemName>Template Item #1</templateItemName>
         <transformationDisplayOrder>1</transformationDisplayOrder>
         <transformationType>BusinessTransformation</transformationType>
         <description>Program Template Item</description>
     </programTemplateItems>
     <programTemplateName>Sample Program Template</programTemplateName>
     <status>Draft</status>
</MfgProgramTemplate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
     <types>
         <members>*</members>
         <name>MfgProgramTemplate</name>
     </types>
     <version>54.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

