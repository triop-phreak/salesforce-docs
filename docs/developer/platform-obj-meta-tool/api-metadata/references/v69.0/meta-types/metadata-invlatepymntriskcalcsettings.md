---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e7d7b2edc4f1dbee222559906893ee1b7e0436a4b29b76a0725690708732f36
title: InvLatePymntRiskCalcSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-invlatepymntriskcalcsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-invlatepymntriskcalcsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8ea85b6e98bee98b598d9e7ccd740996d66b96f91cad7b4272a4aeea1d480ad5
products:
  - Salesforce Platform
---

# InvLatePymntRiskCalcSettings

Represents the org’s settings to identify the level of risks associated with payment of invoices.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`InvLatePymntRiskCalcSettings` values are stored in the `InvLatePymntRiskCalc.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 55.0.

## Fields

### enableInvLatePymntRiskCalc

- **Type:** boolean
- **Required:** No
- **Description:** Indicates the level of risk associated with payment of an invoice when the value is `true`.

## Declarative Metadata Sample Definition

Theis example shows a sample InvLatePymntRiskCalcSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<InvLatePymntRiskCalcSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableInvLatePymntRiskCalc>true</enableInvLatePymntRiskCalc>
</InvLatePymntRiskCalcSettings>
```

This example shows a sample `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>InvLatePymntRiskCalc</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

