---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9bca022368e6a140fb50f13ae2f983a40b2630cc599fbc12909afd64903e9502
title: AutomatedContactsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-automatedcontactssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-automatedcontactssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7a58670163de01cc1159aff60a835dfa1834a1d4c2883e66ca3cae373aa25261
products:
  - Salesforce Platform
---

# AutomatedContactsSettings

Represents an org’s Einstein Automated Contacts settings. These settings let you find new contacts and opportunity contact roles.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AutomatedContactsSettings values are stored in the `AutomatedContacts.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 48.0.

## Fields

### enableAddContactAutomatically

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether new contacts are automatically added from external email accounts (such as Microsoft and Google) to Salesforce (`true`) or not (`false`). The default value is `false`.

`enableAddContactWithSuggestion` must be `true` to use this setting.

**note:** When this feature is enabled, users do not see new contacts as suggestions. The contacts are added automatically.

### enableAddContactRoleAutomatically

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether opportunity contact roles from external accounts are automatically added to Salesforce (`true`) or not (`false`). The default value is `false`.

**note:** When this feature is enabled, users do not see new contact roles as suggestions. The contact roles are added automatically.

### enableAddContactRoleWithSuggestion

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether opportunity contact roles from external accounts are suggested as new Salesforce opportunity contact roles (`true`) or not (`false`). The default value is `true`.

### enableAddContactWithSuggestion

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether new contacts from external accounts (such as Microsoft and Google) are suggested as new Salesforce contacts (`true`) or not (`false`). The default value is `true`.

`enableAddContactRoleWithSuggestion` must be `true` to use this setting.

## Declarative Metadata Sample Definition

The following is an example of the AutomatedContactsSettings.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AutomatedContactsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAddContactAutomatically>true</enableAddContactAutomatically>
	<enableAddContactRoleAutomatically>true</enableAddContactRoleAutomatically>
	<enableAddContactRoleWithSuggestion>true</enableAddContactRoleWithSuggestion>
	<enableAddContactWithSuggestion>true</enableAddContactWithSuggestion>

</AutomatedContactsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the AutomatedContacts settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>AutomatedContactsSettings</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

