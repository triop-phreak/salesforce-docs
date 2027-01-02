---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d613e14672c522e65f96a57322a2fce3a997a05067daa56c95346c860ce470b4
title: MktPlanningOpsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mktplanningopssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mktplanningopssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 650d7cd8d3cc39785afbf36b10450a7798d4551d1138456f550783cb053f348f
products:
  - Salesforce Platform
---
# MktPlanningOpsSettings

Represents the settings for Marketing Planning and Operations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## File Suffix and Directory Location

`MktPlanningOpsSettings` values are stored in the `MktPlanningOps.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 68.0.

## Special Access Rules

Marketing Planning and Operations must be available to access this object. See [Availability of Marketing Planning and Operations](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm).

## Fields

### marketingOpsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Marketing Planning and Operations is enabled (`true`) or disabled (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of an MktPlanningOpsSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MktPlanningOpsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <marketingOpsEnabled>true</marketingOpsEnabled>
</MktPlanningOpsSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
  <types>
    <members>MktPlanningOpsSettings</members>
    <name>Settings</name>
  </types>
  <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

