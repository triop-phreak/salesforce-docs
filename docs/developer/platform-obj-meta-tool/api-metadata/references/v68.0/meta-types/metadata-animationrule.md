---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4098a6d05730ddca3049cd75500686453e2b3663bbaf30e0d79a02de6ae60340
title: AnimationRule
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-animationrule.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-animationrule.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bb2bf211bedf1ebc6a56c6ef8a58aa0eea825b782948c1eeb49e4768b7acbff
products:
  - Salesforce Platform
---
# AnimationRule

Represents criteria for determining when an animation is displayed to Path users.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AnimationRule components have the suffix `animationRule` and are stored in the `animationRules` folder.

## Version

Introduced in API version 46.0.

## Fields

### animationFrequency

- **Type:** string (enumeration of type string)
- **Required:** Yes
- **Description:** Required. The frequency with which an animation is displayed when a user selects the designated picklist values in a path. A value of `always` triggers an animation every time. The values `often`, `sometimes`, and `rarely` trigger an animation progressively less frequently.
- **Possible values:**
  - **always**
  - **often**
  - **sometimes**
  - **rarely**

### developerName

- **Type:** string
- **Required:** Yes
- **Description:** Required. The developer name for the animation rule.

**note:** Only users with View DeveloperName OR View Setup and Configuration permission can view, group, sort, and filter this field.

### isActive

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether the animation rule is active (`true`) or not (`false`).

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the animation rule.

### recordTypeContext

- **Type:** string
- **Required:** Yes
- **Description:** Required. An enum to track whether this AnimationRule applies to all record types for the associated sObject, or only to a single or main record type. Valid values are `All`, `Master`, or `Custom`.

### recordTypeName

- **Type:** string
- **Required:** No
- **Description:** The record type selected for the sObject in which the animation is displayed.

### sobjectType

- **Type:** string
- **Required:** Yes
- **Description:** The object on which the animation rule is run.

### targetField

- **Type:** string
- **Required:** Yes
- **Description:** Required. Name of the field used to determine when to display an animation.

### targetFieldChangeToValues

- **Type:** string
- **Required:** Yes
- **Description:** Required. Values used to determine when to display an animation. When a user selects a value in `targetField` that matches a value stored in `targetFieldChangeToValues`, the animation is displayed.

## Declarative Metadata Sample Definition

The following is an example of an AnimationRule component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AnimationRule xmlns="http://soap.sforce.com/2006/04/metadata">
    <animationFrequency>Always</animationFrequency>
    <developerName>AnimationRule_DeveloperName</developerName>
    <isActive>true</isActive>
    <masterLabel>AnimationRule Label</masterLabel>
    <recordTypeContext>All</recordTypeContext>
    <recordTypeName>__MASTER__</recordTypeName>
    <sobjectType>Opportunity</sobjectType>
    <targetField>StageName</targetField>
    <targetFieldChangeToValues>Delivered, Negotiating, Closed Won</targetFieldChangeToValues>
</AnimationRule>
```

The following is an example `package.xml` that references the AnimationRule component.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PathAssistant</members>
        <name>Settings</name>
    </types>
    <types>
        <members>AnimationRule_Developer_Name</members>
        <name>AnimationRule</name>
    </types>
    <version>46.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

