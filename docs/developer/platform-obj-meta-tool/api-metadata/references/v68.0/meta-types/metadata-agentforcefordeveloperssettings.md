---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b329ac54c493d709c4dfdc5d51f37759cb50788f12f68f1efa39ec9997d42f8c
title: AgentforceForDevelopersSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-agentforcefordeveloperssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-agentforcefordeveloperssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a94e3a52df44c9025c71dcd2c79fb5e266ac4af9c2004814060cd89a2a99ea5f
products:
  - Salesforce Platform
---
# AgentforceForDevelopersSettings

Represents Agentforce for Developers settings.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all org settings metadata types are accessed using the Settings name. See Settings for more details.

## File Suffix and Directory Location

AgentforceForDevelopersSettings values are stored in the `AgentforceForDevelopers.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

`AgentforceForDevelopersSettings` are available in API versions 62.0 and later.

## Fields

### agentforceForDevelopersGeoAwareOptIn

- **Type:** boolean
- **Required:** No

### agentforceForDevelopersOptOut

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Agentforce for Developers is enabled: `true` or `false`. If `true`, Agentforce for Developers isn't enabled in your org, which means that you've opted out of using it. If `false`, Agentforce for Developers is enabled. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the `AgentforceForDevelopers.settings` file:

```
<?xml version="1.0" encoding="UTF-8"?>
        <AgentforceForDevelopersSettings xmlns="http://soap.sforce.com/2006/04/metadata">
        <agentforceForDevelopersOptOut>false</agentforceForDevelopersOptOut>
        </AgentforceForDevelopersSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
     <types>
         <members>AgentforceForDevelopersSettings</members>
         <name>Settings</name>
     </types>
     <version>62.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

