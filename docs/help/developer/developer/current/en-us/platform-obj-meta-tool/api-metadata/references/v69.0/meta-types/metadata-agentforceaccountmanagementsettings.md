---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: efc1dbbf1f91b113ea7ab7fb74696ecf9351afe460402ea5264832c25cc98ca9
title: AgentforceAccountManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-agentforceaccountmanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-agentforceaccountmanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce27fa165d6f5baac765f2f161ef18cc33a0c36f62943ff2e5640b9b480d1c56
products:
  - Salesforce Platform
---

# AgentforceAccountManagementSettings

Represents an org’s Agentforce Account Management settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AgentforceAccountManagementSettings values are stored in the `AgentforceAccountManagement.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 65.0.

## Fields

### enableAccountManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Agentforce Account Management is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of the `AgentforceAccountManagement.settings` file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AgentforceAccountManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAccountManagement>true</enableAccountManagement>
</AgentforceAccountManagementSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>AgentforceAccountManagement</members>
        <name>Settings</name>
    </types>
    <version>65.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

