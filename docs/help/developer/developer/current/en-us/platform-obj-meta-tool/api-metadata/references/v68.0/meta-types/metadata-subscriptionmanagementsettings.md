---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8294a3822b32b46443f6cc39ddd157b2176dfe5fd09810134471aa5d0b3a832b
title: SubscriptionManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-subscriptionmanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-subscriptionmanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cf55e40d50322e4d78d7a4b8016e132a075c9b3714173e73a7666473230b881e
products:
  - Salesforce Platform
---
# SubscriptionManagementSettings

Represents the settings used to manage recurring subscriptions.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`SubscriptionManagementSettings` values are stored in the `subscriptionmanagement.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Introduced in API version 55.0.

## Special Access Rules

This metadata type is available with Subscription Management.

## Fields

### enableBillingDocGen

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether document generation is enabled in the org (`true`) or not (`false`). The default value is `false`.

### enableConvertNegativeInvoiceLinesToCreditMemoAndApply

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether to convert negative invoice lines into a credit note (`true`) or not (`false`). This credit note holds a positive balance that you can later use to apply against future invoices. The default value is `false`.

### enableInvHeaderLvlSettlement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether payments can be applied on the whole invoice (`true`) or only on invoice lines (`false`). The default value is `false`.

### enablePaymentScheduleAutomation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the payment schedule and payment schedule item are created automatically (`true`) or not (`false`). The default value is `false`.

### enableRefundAutomation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether refunds are processed automatically (`true`) or not (`false`). The default value is `false`.

### enableRevSubMgmtBlngOptOut

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the billing schedules in Subscription Management are disabled (`true`) or not (`false`). The default value is `false`.

### enableSubscriptionManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Subscription Management is enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

This example shows a sample SubscriptionManagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<SubscriptionManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableSubscriptionManagement>true</enableSubscriptionManagement>
</SubscriptionManagementSettings>
```

This example shows a sample `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>SubscriptionManagementSettings</members>
        <name>Settings</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

