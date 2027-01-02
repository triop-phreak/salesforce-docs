---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 18dbf6f1b13a062e44460de2decc2a20c0cf0394a49c89e66000144cc53a2f23
title: HelpSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-helpsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-helpsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4df05974a6f85734b773b7e483922653674503eb13e09384009d299aa321c7b5
products:
  - Salesforce Platform
---

# HelpSettings

Represents the org setting that changes the destination of help.salesforce.com to an alternative URL. Use this setting to deploy and retrieve the alternative Help URL.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

HelpSettings values are stored in the `Help.settings` file in the settings directory. The .settings files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 68.0.

## Special Access Rules

To retrieve or deploy HelpSettings, users need the Customize Application permission. You can’t create or delete this component. HelpSettings isn’t supported in unlocked packages.

## Fields

### alternativeUrl

- **Type:** string
- **Required:** No
- **Description:** The alternative URL that opens when users access Salesforce Help. The URL can contain up to 255 characters and must be a valid URL. If validation fails, deployment returns an INVALID_OPERATION error. If the element is omitted from a deployment, the existing URL doesn’t change. To clear the alternative URL, leave the field blank.

## Declarative Metadata Sample Definition

The following is an example of a HelpSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<HelpSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <alternativeUrl>https://help.example.com/docs</alternativeUrl>
</HelpSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Help</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

