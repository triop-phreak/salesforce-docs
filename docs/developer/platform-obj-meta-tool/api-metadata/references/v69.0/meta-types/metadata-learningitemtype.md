---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2c2a8b627c386edbd853d5e3762703f0b9bad302b585a000d69c0e9e7d39886
title: LearningItemType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-learningitemtype.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-learningitemtype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927b672bb4d21d64e70fe907a8de7561cb06cd7aaa8baf033b2f74e7be28c833
products:
  - Salesforce Platform
---

# LearningItemType

Represents a custom exercise type that an Enablement user takes in an Enablement program in the Guidance Center. A custom exercise type also requires a corresponding LearningItem record for the Guidance Center and corresponding EnblProgramTaskDefinition and EnblProgramTaskSubCategory records for when admins create a program in Program Builder.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

LearningItemType components have the suffix `.learningItemType` and are stored in the `learningItemTypes` folder.

## Version

Introduced in API version 62.0.

## Special Access Rules

- For Enablement admins to create, update, and delete Enablement programs, the Design and Deliver Enablement Programs permission is required. This permission is enabled by default as part of the Manage Enablement Essentials permission set, which comes with the Enablement add-on license.
- For users who take Enablement programs, the Take Enablement Programs permission is required. This permission is enabled by default as part of the Use Enablement Programs permission set, which comes with the Enablement add-on license.

**important:** Custom exercises aren’t compatible with Partner Enablement programs.

## Fields

### apexEvaluationHandler

- **Type:** string
- **Required:** No
- **Description:** The ID of the Apex class that specifies how progress and completion of the custom exercise is assessed when users take the program in the Guidance Center.

### apexSerializerDeserializer

- **Type:** string
- **Required:** No
- **Description:** The ID of the Apex class that specifies how data related to the custom exercise type is retrieved and deployed with change sets or managed packages.

### customField

- **Type:** string
- **Required:** Yes
- **Description:** Required. The programmatic name of a custom lookup field on the [LearningItem object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitem.htm) that references the custom object used with this custom exercise.

For example, if a custom exercise type shows a screen flow, maybe the custom object’s name is `ScreenFlow_Object__c` and the custom field on LearningItem is named `ScreenFlow_Field__c`. For details, see [Implement Custom Exercise Types for Enablement Programs](https://developer.salesforce.com/docs/sales/enablement/guide/enablement-custom-exercises-intro.html) in the *Sales Programs and Partner Tracks with Enablement Developer Guide*.

This field is unique within your organization.

### customObject

- **Type:** string
- **Required:** Yes
- **Description:** Required. The programmatic name of the custom object used with this custom exercise.

For example, if a custom exercise type shows a screen flow, maybe the custom object’s name is `ScreenFlow_Field__c`. For details, see [Implement Custom Exercise Types for Enablement Programs](https://developer.salesforce.com/docs/sales/enablement/guide/enablement-custom-exercises-intro.html) in the *Sales Programs and Partner Tracks with Enablement Developer Guide*.

This field is unique within your organization.

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The unique programmatic name for the LearningItemType record.

### icon

- **Type:** string
- **Required:** Yes
- **Description:** Required. The icon to use for the custom exercise type in the Guidance Center.

### lightningComponentDefinition

- **Type:** string
- **Required:** Yes
- **Description:** Required. The ID of the Lightning Web Component used to show the custom exercise’s content when a user opens the exercise in the Guidance Center.

This field sets the value of the `LightningComponentName` field on the [LearningItemType object](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_learningitemtype.htm).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for the LearningItemType, which is defined when it’s created.

## Declarative Metadata Sample Definition

The following is an example of a LearningItemType component for a custom exercise type that shows a screen flow.

```
<?xml version="1.0" encoding="UTF-8"?>
<LearningItemType xmlns="http://soap.sforce.com/2006/04/metadata">
    <apexEvaluationHandler>ScreenFlowEvaluationHandler</apexEvaluationHandler>
    <apexSerializerDeserializer>ScreenFlowSerializerDeserializer</apexSerializerDeserializer>
    <customField>ScreenFlow_Field__c</customField>
    <customObject>ScreenFlow_Object__c</customObject>
    <developerName>ScreenFlowLearningItemType</developerName>
    <icon>standard:flow</icon>
    <lightningComponentDefinition>screenFlowViewer</lightningComponentDef>
    <masterLabel>Screen Flow Exercise</masterLabel>
</LearningItemType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>ScreenFlowLearningItemType</members>
        <name>LearningItemType</name>
    </types>
    <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

