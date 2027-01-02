---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dcad643f110b45159ad0aa39e3450ba104a15626d9413f93c5685c21cd564a04
title: AccountIntelligenceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountintelligencesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountintelligencesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b543cb7905c60a727882157cac4079d40a8e6fb8eb5bee00a127710482bd2444
products:
  - Salesforce Platform
---

# AccountIntelligenceSettings

Represents an org’s Account Intelligence settings. These settings control features that make it easy for sales reps to create accounts, see relevant news articles, and add logos to account records.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountIntelligenceSettings values are stored in the `AccountIntelligence.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 48.0.

## Fields

### enableAccountLogos

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether your sales reps can see available company logos (`true`) or not (`false`). The logos are for US-based companies only. The default value is `false`.

`enableAutomatedAccountFields` must be `true` to use this setting.

### enableAutomatedAccountFields

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Automated Account Fields is enabled (`true`) or not (`false`). The default value is `false`.

### enableNewsStories

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether News is enabled (`true`) or not (`false`). The default value is `false`.

`enableAutomatedAccountFields` must be `true` to use this setting.

## Declarative Metadata Sample Definition

The following is an example of the AccountIntelligence.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountIntelligenceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAccountLogos>true</enableAccountLogos>
	<enableAutomatedAccountFields>true</enableAutomatedAccountFields>
	<enableNewsStories>true</enableNewsStories>
</AccountIntelligenceSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the AccountIntelligence settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>AccountIntelligence</members>
 <name>Settings</name>
	</types>
	<version>48.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

