---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9415c06a890117d209d003ee947ff0e5827db4a8918a0c9e9785afb0620bd1a
title: SandboxSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-sandboxsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sandboxsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4390c18ffcdadbbebd079a509c9f34814e2bea2294afff46e3808a2a99412b12
products:
  - Salesforce Platform
---
# SandboxSettings

Represents Sandbox settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SandboxSettings values are stored in the `Sandbox.settings` file in the `settings` folder. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

SandboxSettings are available in API version 56.0 and later.

## Fields

### disableSandboxExpirationEmails

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to disable sandbox expiration email notifications for the source (production) org: `true` or `false`. When disabled in the source (production) org, users no longer receive email notifications for impending deletions of sandboxes that have been inactive for 180 days or longer.

### sandboxDetailNewUIOptOut

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a SandboxSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SandboxSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <disableSandboxExpirationEmails>true</disableSandboxExpirationEmails>
</SandboxSettings>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

