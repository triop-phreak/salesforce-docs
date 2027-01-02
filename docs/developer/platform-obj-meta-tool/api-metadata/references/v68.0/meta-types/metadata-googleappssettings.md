---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8849b924130a830813fb49bace95dc935893f95cca0b5b597f7e49d759ce9bae
title: GoogleAppsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-googleappssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-googleappssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41cd772d955d0ae9c0d89599f67cb9511f34102774ef45184eea33f6f8d78d47
products:
  - Salesforce Platform
---
# GoogleAppsSettings

Represents the settings for Google Apps in Salesforce.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

A GoogleAppsSettings component file has the suffix `.settings` and is stored in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 46.0.

## Fields

### enableGmailButtons

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Gmail Buttons setting is enabled (`true`) or not (`false`).

### enableGmailButtonsAndLinks

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Gmail Buttons and Links are enabled (`true`) or not (`false`).

### enableGmailLinks

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Gmail Links setting is enabled (`true`) or not (`false`).

### enableGoogleDocs

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Add Google Docs to Salesforce setting is enabled (`true`) or not (`false`).

### enableGoogleDocsTab

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Add Google Docs button on the Libraries tab is enabled (`true`) or not (`false`).

### enableGoogleTalk

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Google Talk Sidebar Component is enabled (`true`) or not (`false`).

### googleAppsDomain

- **Type:** string
- **Required:** No
- **Description:** Specifies the domain registered for your organization’s Google Apps account.

### googleAppsDomainLinked

- **Type:** boolean
- **Required:** No

### googleAppsDomainValidated

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a GoogleAppsSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<GoogleAppsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableGmailButtons>false</enableGmailButtons>
    <enableGmailButtonsAndLinks>false</enableGmailButtonsAndLinks>
    <enableGmailLinks>false</enableGmailLinks>
    <enableGoogleDocs>false</enableGoogleDocs>
    <enableGoogleDocsTab>false</enableGoogleDocsTab>
    <enableGoogleTalk>false</enableGoogleTalk>
    <googleAppsDomain>example.com</googleAppsDomain>
    <googleAppsDomainLinked>false</googleAppsDomainLinked>
    <googleAppsDomainValidated>false</googleAppsDomainValidated>
</GoogleAppsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the Google Apps settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>GoogleApps</members>
 <name>Settings</name>
	</types>
	<version>46.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

