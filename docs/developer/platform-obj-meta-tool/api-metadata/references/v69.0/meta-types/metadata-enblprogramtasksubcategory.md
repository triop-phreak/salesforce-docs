---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2af693db71d8b8e9cf4255e9ce509d49846c6232df01008116fcb88e9df77471
title: EnblProgramTaskSubCategory
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-enblprogramtasksubcategory.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-enblprogramtasksubcategory.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 397d7deeafde19b4fb527013978e0208e7c4434c71b65da95712ee2d7b9c2250
products:
  - Salesforce Platform
---

# EnblProgramTaskSubCategory

Represents a custom exercise type that an Enablement admin adds to an Enablement program in Program Builder. A custom exercise type also requires a corresponding EnblProgramTaskDefinition record for Program Builder and corresponding LearningItem and LearningItemType records for when users take the exercise in the Guidance Center.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

EnblProgramTaskSubCategory components have the suffix `.enblProgramTaskSubCategory` and are stored in the `enblProgramTaskSubCategories` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

- For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.

**important:** Custom exercises aren’t compatible with Partner Enablement programs.

## Fields

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique programmatic name for the EnblProgramTaskSubCategory record.

### icon

- **Type:** string
- **Required:** Yes
- **Description:** Required. The icon to use for the custom exercise type in Program Builder.

### learningItemType

- **Type:** string
- **Required:** Yes
- **Description:** Required. The programmatic name of the [LearningItemType](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-learningitemtype.md) record that represents this custom exercise type in the Guidance Center when users take a program.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for the EnblProgramTaskSubCategory, which is defined when it’s created.

## Declarative Metadata Sample Definition

The following is an example of an EnblProgramTaskSubCategory component for a custom exercise type that shows a screen flow.

```
<?xml version="1.0" encoding="UTF-8"?>
<EnblProgramTaskSubCategory xmlns="http://soap.sforce.com/2006/04/metadata">
    <developerName>ScreenFlowTaskSubCategory</developerName>
    <icon>standard:flow</icon>
    <learningItemType>ScreenFlowLearningItemType</learningItemType>
    <masterLabel>Screen Flow Exercise</masterLabel>
</EnblProgramTaskSubCategory>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ScreenFlowTaskSubCategory</members>
        <name>EnblProgramTaskSubCategory</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

