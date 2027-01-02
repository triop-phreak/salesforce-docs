---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db930def9eefd4d190524ca35a7fdbaca8bb5a4a6fe240b81ea39a8a4946a58f
title: InvocableActionSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-invocableactionsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-invocableactionsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d976484f906d032b4ab4dfa1a68a6cce542cf27e733a3d0782a4a72e19c9de4
products:
  - Salesforce Platform
---
# InvocableActionSettings

Represents the org’s invocable action settings, such as whether partial save is allowed.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

InvocableActionSettings values are stored in the `InvocableAction.settings` file in the settings directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 47.0.

## Fields

### isPartialSaveAllowed

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether partial save is enabled for most invocable actions that are invoked via REST API and executed in bulk. When the value is `true`, Salesforce tries three times to execute invocable actions that run successfully and rolls back only the invocable actions that fail to execute. This functionality is called partial save. If the field is set to `false`, if one invocable action fails, Salesforce rolls back other invocable actions in the same transaction and the entire transaction fails.

Corresponds to the Enable Partial Save for Invocable Actions critical update.

## Declarative Metadata Sample Definition

The following is an example of the InvocableAction.settings file.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvocableActionSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <isPartialSaveAllowed>false</isPartialSaveAllowed>
</InvocableActionSettings>
```

```

```

## Example Package Manifest

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>InvocableAction</members>
 <name>Settings</name>
	</types>
	<version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

