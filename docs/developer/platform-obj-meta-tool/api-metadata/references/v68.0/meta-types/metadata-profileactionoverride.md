---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0ec40540fdecc7a23d6fa5b9df25f0f983747456226e50a3cd4897b4df0bec4f
title: ProfileActionOverride
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-profileactionoverride.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profileactionoverride.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fa19cb89620d10bd80d88a097de05694dcbbf0eb4e0422225499ae1d33e13d37
products:
  - Salesforce Platform
---
# ProfileActionOverride

Represents an override of an ActionOverride by a user profile. You can use it to override an ActionOverride on a standard Home tab or object record page in Lightning Experience. When a user logs in with a profile, a matching ProfileActionOverride assignment takes precedence over existing overrides for the Home tab or record page specified in ActionOverride. In API versions 39.0 to 44.0, you can access ProfileActionOverride by accessing its encompassing [CustomApplication](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customapplication.md) or [Profile](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profile.md) metadata types. In API version 45.0 and later, you can access ProfileActionOverride only by accessing its encompassing [CustomApplication](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-customapplication.md).

**note:** ProfileActionOverrides aren’t supported in packaging. They’re supported in change sets, but you have to add them manually.

## File Suffix and Directory Location

Profile-based action overrides are defined as part of a custom application or profile.

## Version

ProfileActionOverrides are available in API version 39.0 and later.

ProfileActionOverride can be defined on Profile or CustomApplication for API version 39.0 to 44.0. In API version 45.0 and later, ProfileActionOverride must be defined for CustomApplication instead. Beginning with API version 45.0, Home page assignments related to user profile must also have a corresponding app assignment because more granular Home page assignments are supported. As a result, ProfileActionOverride is defined for CustomApplication rather than Profile.

## Fields

### actionName

- **Type:** string
- **Required:** Yes
- **Description:** The name of the action. The only valid values are `Tab` and `View`.

If `pageOrSobjectType` is `standard-home`, this field must be `Tab`. The `Tab` action is supported only when ProfileActionOverride is being specified as part of a Profile in API version 39.0 to 44.0.

In API version 45.0 and later, this action is supported only when ProfileActionOverride is being specified as part of a CustomApplication, `pageOrSobjectType` is `standard-home`, and this field is `Tab`.

If `pageOrSobjectType` is `record-home`, this field must be `View`. The `View` action is supported only when ProfileActionOverride is being specified as part of a CustomApplication.

### content

- **Type:** string
- **Required:** No
- **Description:** Read-only. Represents the name of the Lightning page being used as the override.

### formFactor

- **Type:** FormFactor (enumeration of type string)
- **Required:** Yes
- **Description:** The size of the page being overridden. The `Large` value represents the Lightning Experience desktop environment.

### pageOrSobjectType

- **Type:** string
- **Required:** Yes
- **Description:** The name of the page being overridden. The only valid values are `record-home` and `standard-home`. If the `actionName` is `Tab`, this field must be `standard-home`

### recordType

- **Type:** string
- **Required:** No
- **Description:** The record type associated with the override. If `pageOrSobjectType` is `standard-home`, this field must be `null`. This field is required when `actionName` is set to `View`.

### type

- **Type:** [ActionOverrideType (enumeration of type string)](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-actionoverride.md#actionoverridetype-type)
- **Required:** Yes
- **Description:** Read-only. The type of action override. The only valid value is `flexipage`.

## Declarative Metadata Sample Definition

You can define a ProfileActionOverride like this.

```
<CustomApplication xmlns="http://soap.sforce.com/2006/04/metadata">
    <profileActionOverrides>
        <actionName>View</actionName>
        <content>CustomObjectFlexiPage</content>
        <formFactor>Large</formFactor>
        <pageOrSobjectType>TestObj__c</pageOrSobjectType>
        <type>Flexipage</type>
        <profile>standard</profile>
        <recordType>TestObj__c.TestRecordType</recordType>
    </profileActionOverrides>
    <defaultLandingTab>standard-home</defaultLandingTab>
    <formFactors>Large</formFactors>
    <label>My Custom App</label>
    <tab>standard-Account</tab>
    <tab>standard-Opportunity</tab>
    <uiType>Lightning</uiType>
    <navType>Standard</navType>
</CustomApplication>
```

Here’s an example `package.xml`.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>MyCustomApp</members>
        <name>CustomApplication</name>
    </types>
    <version>39.0</version>
</Package>
```

## Usage

You can't delete custom app ProfileActionOverrides by deploying with `destructiveChange.xml`. To delete a ProfileActionOverride, retrieve the app. In the app definition file, find the `<profileActionOverrides>` section, and remove the `<content>` row. Then, change the `<type>` value in that same section to `default` instead of `flexipage`. Do this for every override you want to reset. After making the changes, rezip the folder and deploy.

You can remove one override at a time each with its own deploy, or you can remove multiple overrides in a single deploy. However, we recommend that you do a fresh retrieve every time you want to delete a new override. Don’t use a previously retrieved file.

Avoid creating duplicate ProfileActionOverrides in your org. Duplicate ProfileActionOverrides can cause problems, including being unable to select or deselect the **Disable end user personalization of nav items in this app** option in app settings and the **Disable Navigation Bar Personalization in Lightning Experience** User Interface setting.

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

