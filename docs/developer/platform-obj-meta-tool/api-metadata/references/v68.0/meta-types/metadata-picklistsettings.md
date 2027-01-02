---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3331d619449b41bc6b7e470d933f6aac3a0c9910f507594edf561ab4124e4f0d
title: PicklistSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-picklistsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-picklistsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25a888ef65aa9a12ba14050dac0f3a09ba58a795855d6dff81e01fe740660e35
products:
  - Salesforce Platform
---
# PicklistSettings

Represents an org’s picklist settings. These settings control the behavior of a picklist.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PicklistSettings values are stored in a single file named `Picklist.settings` in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Picklist settings are available in API version 47.0 and later.

## Fields

### isPicklistApiNameEditDisabled

- **Type:** boolean
- **Required:** No
- **Description:** While `true`, users, including admins with Customize Application permission, can’t change the API name of a picklist field. Formulas reference a picklist’s API name so that the formula continues to work even if the displayed name value changes. Prevent changes to the API name to protect the references to fields in formulas or during integrations, such as during a data import. The default is `false`.

## Declarative Metadata Sample Definition

The following is a sample `picklist.settings` metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
<PicklistSettings xmlns="http://soap.sforce.com/2006/04/metadata">
  <isPicklistApiNameEditDisabled>true</isPicklistApiNameEditDisabled>
</PicklistSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>Picklist</members>
		<name>Settings</name>
	</types>
	<version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

