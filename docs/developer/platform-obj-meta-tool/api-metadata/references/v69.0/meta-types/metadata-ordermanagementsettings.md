---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1240e0698fea3dc4eb21a03a5f6d57bfffc607c12760e704b5eca57a52c29513
title: OrderManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-ordermanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ordermanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 20cb008f2dd37930f6177cc2c4d0717154e69ec1e9ffd7a995c60ba274b2ace8
products:
  - Salesforce Platform
---
# OrderManagementSettings

Represents options for the Salesforce Order Management product.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OrderManagementSettings values are stored in the `OrderManagement.settings` file in the `settings` directory. The `.settings` files are different from other named components because there is only one settings file for each settings component.

## Version

Order Management settings are available in API version 48 and later.

## Special Access Rules

This metadata type is only accessible by developers and customers using Salesforce Order Management.

## Fields

### deliveryEstimationEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Specifies whether delivery estimation is active (`true`) or not (`false`). The default value is `false`.

### enableActivityFeedPerChangeOrder

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether an activity feed is enabled for each individual change order, allowing activity tracking to be scoped at the change order level.

### enableB2CHighScaleOrders

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the B2C Commerce integration uses high-scale order ingestion. Requires `enableHighScaleOrders`.

### enableB2CIntegration

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Order Management is allowed to accept order data from B2C Commerce (`true`) or not (`false`). The default value is `false`.

### enableBillingTypeOrdSummCreation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Order Management uses the sales channel’s billing type when it creates an order summary. The billing type determines which entitlement the order summary counts against.

### enableDuplicateManagement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the Order Management B2C Commerce Integration applies the Salesforce org’s duplicate and matching rules for Accounts, Contacts, and Person Accounts to shopper records (`true`) or not (`false`). The default value is `false`. The Setup toggle label is **B2C Integration Data Matching Rules**.

### enableHighScaleOrders

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** Indicates whether high-scale order ingestion is enabled for the org. The default value is `false`. To use high-scale ingestion for B2C Commerce orders, also enable `enableB2CHighScaleOrders`.

### enableIndividualOrderItemTaxAdjustments

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether tax adjustments can be applied at the individual order item level, rather than being applied only at an aggregate order level.

### enableMRURecordCaching

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether most-recently-used (MRU) record caching is enabled.

### enableOMAutomation

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether order management automation is enabled, activating automated processing behaviors within the order management configuration.

### enableOrderManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Order Management features are enabled (`true`) or not (`false`). The default value is `false`.

### enablePersonAccountsForShoppers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether Order Management represents each shopper with a Person Account (`true`) or a normal Account and a Contact (`false`). The default value is `false`.

### initOMAutomation

- **Type:** boolean
- **Required:** No
- **Description:** When enabled, sets the default field-level security for selected Order Management fields across all profiles, including fields on orders, order products, shipments, and return orders.

### enableFractionalQuantities

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether fractional (non-integer) quantities are supported on order products and related records when set to true.

### enableNoAdjustmentConsideredForFeeTaxCalc

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether fee tax calculations are performed without considering price adjustments when set to true.

### enableOMInsightsSlackNotifications

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Slack notifications for order management insights are enabled when set to true.

### enableRecurringOrders

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether recurring orders are enabled, allowing orders to be automatically generated on a repeating schedule, when set to true.

## Declarative Metadata Sample Definition

The following is an example of an OrderManagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OrderManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata" 
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <enableOrderManagement>true</enableOrderManagement>
    <deliveryEstimationEnabled>false</deliveryEstimationEnabled>
    <enableB2CIntegration>true</enableB2CIntegration>
    <enableDuplicateManagement>true</enableB2CIntegration>
    <enableHighScaleOrders>false</enableB2CSelfService>
    <enablePersonAccountsForShoppers>true</enablePersonAccountsForShoppers>
    </OrderManagementSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>OrderManagement</members>
        <name>Settings</name>
    </types>
    <version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

