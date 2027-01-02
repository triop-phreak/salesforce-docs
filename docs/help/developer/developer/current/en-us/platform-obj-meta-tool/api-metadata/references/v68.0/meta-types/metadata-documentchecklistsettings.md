---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c292168105b7bcff77ad7588b97ceced0511794f50c02069dd4801aa89660879
title: DocumentChecklistSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-documentchecklistsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-documentchecklistsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ddab8eaadd092ba4b28bae09a7c22b056fe53f40a3c59c9f22077e4090841d1d
products:
  - Salesforce Platform
---
# DocumentChecklistSettings

Represents an org’s DocumentChecklistItem settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for more details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DocumentChecklistSettings components are stored in the `DocumentChecklist.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 55.0.

## Fields

### aIAssistedDocValPref

- **Type:** boolean
- **Required:** No

### dciCSharingOptimization

- **Type:** boolean
- **Required:** No

### dciCustomSharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the custom sharing rule for document checklist items is enabled for your org (`true`) or not (`false`). The default value is `false`.

### deleteDCIWithFiles

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether deletion of document checklist items is enabled for your org (`true`) or not (`false`). The default value is `false`.

### enhancedDocValCmp

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a DocumentChecklistSettings.settings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DocumentChecklistSettings
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<dciCustomSharing>true</dciCustomSharing>
	<deleteDCIWithFiles>true</deleteDCIWithFiles>
</DocumentChecklistSettings>
```

## Example Package Manifest

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>DocumentChecklist</members>
 <name>Settings</name>
	</types>
	<version>55.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

