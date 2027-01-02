---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3b7aaef1c838b114bdbc9533d417b73e8a0452b872d5d0d911ef8029b2f2bb07
title: SurveySettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-surveysettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-surveysettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70a990424f924068362f9186e2f45fb31b8cd4487b1d9d33745b7b7eee984863
products:
  - Salesforce Platform
---
# SurveySettings

Represents an org’s survey settings. Use the SurveySettings component to enable Salesforce Surveys, enable Customer Lifecycle Maps, and choose whether the owner of a survey can manage the responses.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`SurveySettings` values are stored in a single file named `Survey.settings` in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### enableConversationalSurveys

- **Type:** boolean
- **Required:** No

### enableGenerativeAISurveys

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether AI-Generated Surveys is enabled for your org (true) or not (false). The default value is `false`.

### enableIndustriesCxmEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Customer Lifecycle Maps is enabled for your org (true) or not (false). The default value is `false`.

### enableSurvey

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Surveys is enabled for your org (true) or not (false). The default value is `false`.

### enableSurveyInvLinkWithoutAppExtension

- **Type:** boolean
- **Required:** No

### enableSurveyOwnerCanManageResponse

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the owner of a survey can manage its responses. The default value is `false`.

### enableSurveyScrt2Api

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

This example shows a sample SurveySettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SurveySettingsxmlns="http://soap.sforce.com/2006/04/metadata">
<enableIndustriesCxmEnabled>false</enableIndustriesCxmEnabled>
<enableSurvey>true</enableSurvey>
<enableSurveyOwnerCanManageResponse>false</enableSurveyOwnerCanManageResponse>
<enableGenerativeAISurveys>false</enableGenerativeAISurveys>
</SurveySettings>
```

This example shows a sample `package.xml` file that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Survey</members>
        <name>Settings</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

