---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0b1173847c43c2309b395df0b0fd6e7f520e8ecbbc98f0ec10b1a2d52f5cd54b
title: PurchaseOrderMgmtSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-mfg-auto/mfg-api-devguide/guides/manufacturing-api/mfg-purchaseordermgmtsettings-metadata-api.md
canonical_url: https://developer.salesforce.com/docs/industries/mfg-api-devguide/guide/mfg-purchaseordermgmtsettings-metadata-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dca56d214a4d3c8a0037afef49d87bd9f639c08179275350c12c97bfbe172762
products:
  - Manufacturing
---

# PurchaseOrderMgmtSettings

Represents the settings for enabling Manufacturing features like Purchase Order Management.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

PurchaseOrderMgmtSettings components have the suffix `PurchaseOrderMgmt.settings` and are stored in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

PurchaseOrderMgmtSettings components are available in API version 66.0 and later.

## Fields

### enablePurchaseOrderMgt

-   **Field Type**: boolean
-   **Description**: Indicates whether the Purchase Order Management feature of Manufacturing Cloud is enabled (`true`) or turn off (`false`) for your org. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a PurchaseOrderMgmtSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<PurchaseOrderMgmtSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enablePurchaseOrderMgt>true</enablePurchaseOrderMgt>
</PurchaseOrderMgmtSettings>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PurchaseOrderMgmt</members>
        <name>Settings</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about by using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

