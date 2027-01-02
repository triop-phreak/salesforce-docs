---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be7a878ca492e80262cde548d243e0ac8749b26bb6157031586946a7f7839ad5
title: CommerceSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-commercesettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-commercesettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b94aa64951b3adf76490d3fb9c24d3205c6cf28ca050dce422a0f7159458ce9a
products:
  - Salesforce Platform
---

# CommerceSettings

Represents settings for various Commerce features.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

CommerceSettings values are stored in the `Commerce.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there’s only one settings file for each settings component.

## Version

Commerce Settings are available in API version 50.0 and later.

## Special Access Rules

A B2B Commerce or D2C Commerce license and access to Commerce objects is required.

## Fields

### b2CMerchantAgentEnabled

- **Type:** boolean
- **Required:** No

### buyerGroupExtensibility

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether Buyer Group Extensibility is enabled (`true`) or not (`false`).

### commerceAgentTemplateEnabled

- **Type:** boolean
- **Required:** No

### commerceAnalyticsEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce Analytics is enabled (`true`) or not (`false`).

### commerceAppEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce App is enabled (`true`) or not (`false`).

### commerceConciergeEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce Concierge bots are enabled (`true`) or not (`false`).

### commerceContractPricing

- **Type:** boolean
- **Required:** No

### commerceCopilotEcomEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce Copilot is enabled (`true`) or not (`false`).

### commerceDCSegmentEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the segment integration is enabled (`true`) or not (`false`).

### commerceDiscoveryExpansion

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the Commerce Discovery Expansion service is enabled (`true`) or not (`false`).

### commerceEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce is enabled (`true`) or not (`false`).

### commerceHighPrecisionQtyNGP

- **Type:** boolean
- **Required:** No

### commerceNGPEnabled

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether NGP (“Salesforce”) Pricing is enabled (`true`) or not (`false`).

### commerceProcedurePlan

- **Type:** boolean
- **Required:** No

### commerceRLMSubs

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Commerce Revenue Lifecycle Management Subscriptions is enabled (`true`) or not (`false`).

### convCommShopCopilotEnabled

- **Type:** boolean
- **Required:** No

### conversationalB2CCommerceEnabled

- **Type:** boolean
- **Required:** No

### enableCheckoutHSOIPref

- **Type:** boolean
- **Required:** No

### extendCommerceContext

- **Type:** boolean
- **Required:** No

### externalProductMediaEnabled

- **Type:** boolean
- **Required:** No

### generateInvPerSubscription

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates whether a separate invoice is generated per subscription (`true`) or not (`false`).

### lowestUnitPriceTracking

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether lowest unit price tracking (for EU customers) is enabled (`true`) or not (`false`).

### messagingEngagementDataKit

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Message Engagement data kit is enabled (`true`) or not (`false`). Message Engagement data kit is a data model object (DMO) for a user’s engagement with a marketing message.

## Declarative Metadata Sample Definition

The following is an example of a CommerceSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CommerceSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<buyerGroupExtensibility>false</buyerGroupExtensibility>
	<commerceAnalyticsEnabled>false</commerceAnalyticsEnabled>
	<commerceAppEnabled>false</commerceAppEnabled>
	<commerceConciergeEnabled>false</commerceConciergeEnabled>
	<commerceCopilotEcomEnabled>false</commerceCopilotEcomEnabled>
	<commerceDCSegmentEnabled>false</commerceDCSegmentEnabled>
	<commerceDiscoveryExpansion>false</commerceDiscoveryExpansion>
	<commerceEnabled>false</commerceEnabled>
	<commerceNGPEnabled>false</commerceNGPEnabled>
	<commerceRLMSubs>false</commerceRLMSubs>
	<generateInvPerSubscription>false</generateInvPerSubscription>
	<lowestUnitPriceTracking>false</lowestUnitPriceTracking>
	<messagingEngagementDataKit>false</messagingEngagementDataKit>
</CommerceSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Commerce</members>
        <name>Settings</name>
    </types>
    <version>64.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see Settings. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

