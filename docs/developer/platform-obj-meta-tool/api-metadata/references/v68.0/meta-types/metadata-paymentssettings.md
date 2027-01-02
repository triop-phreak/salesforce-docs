---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 534824fe6cd2a855000b39cff369afae6681d34c575d15984928f325a7d9351d
title: PaymentsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-paymentssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-paymentssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37870b13f97e4ead0a59410be988618584f91ee8a4aabbfc37557cce3419d0c5
products:
  - Salesforce Platform
---
# PaymentsSettings

Represents the Salesforce Payments settings when this feature is enabled for the org.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`PaymentsSettings` values are stored in the `Payments.settings` file in the `settings` folder.

The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 57.0.

## Special Access Rules

This metadata type is only accessible by developers and customers using Salesforce Payments.

## Fields

### enablePayments

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Salesforce Payments is enabled (`true`) or not (`false`) for an org. The default is false.

## Declarative Metadata Sample Definition

The following is a sample `payments.settings` metadata file.

```
<?xml version="1.0" encoding="UTF-8"?>
   <PaymentsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
     <enablePayments>true</enablePayments>
   </PaymentsSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Payments</members>
        <name>Settings</name>
    </types>
    <version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

