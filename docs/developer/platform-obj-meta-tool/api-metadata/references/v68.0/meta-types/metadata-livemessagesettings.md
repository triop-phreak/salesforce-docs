---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef3d2449f92e29bbfd87d487e55d15b18e26b9e50a53dd484c7fd1c9f22dadf4
title: LiveMessageSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-livemessagesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-livemessagesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1096e39be4f73c04780bb197974d075ecdd5fba04a7b4d29b2e84c8941bc4642
products:
  - Salesforce Platform
---
# LiveMessageSettings

Represents an org’s LiveMessage settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Version

Introduced in API version 42.0.

## File Suffix and Directory Location

LiveMessageSettings values are stored in the LiveMessage.settings file in the settings folder. The .settings files are different from other named components because there is only one settings file for each settings component.

## Fields

### enableCheckCEUserPerm

- **Type:** boolean
- **Required:** No
- **Description:** Gives access to ConversationEntry objects only to users with the Access Conversation Entries user permission enabled (true) or to all users (false) in an org.

For orgs created before API version 50.0, the default value is `false`.

For orgs created on or after API version 50.0, the default value is `true`.

### enableLiveMessage

- **Type:** boolean
- **Required:** No
- **Description:** Turns LiveMessage on (`true`) or off (`false`) in an org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a `liveMessageSettings` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<LiveMessageSettings xmlns="http://soap.sforce.com/2006/04/metadata">
   <enableLiveMessage>true</enableLiveMessage>
</LiveMessageSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>LiveMessage</members>
        <name>Settings</name>
    </types>
    <version>44.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

