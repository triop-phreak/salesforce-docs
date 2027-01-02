---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 797a4ed9778e531e55f6c4f5b835b524b692aaecbfbfaaaa9e4b2d9385ce0136
title: BotSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-botsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-botsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a3f02b938312e23ed82b077de10a3c8b724200093896304f0ec2e1b65de87dab
products:
  - Salesforce Platform
---

# BotSettings

Represents an organization’s Einstein Bot settings, such as whether or not Einstein Bots is enabled.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

Bot components have the suffix `.bot` and are stored in the `bot` folder.

## Version

Bot components are available in API version 46.0 and later.

## Special Access Rules

Bot metadata deployment and retrieval are not supported for Lead Nurturing and Sales Coach Agents.

## Fields

### enableBots

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Bots is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of a BotSetting. This example has been trimmed to make it easier to read.

```
<?xml version="1.0" encoding="UTF-8"?>
<BotSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableBots>true</enableBots>
</BotSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Bot</members>
        <name>Settings</name>
    </types>
    <version>46.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

