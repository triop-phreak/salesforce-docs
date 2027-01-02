---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f32d999ff02813ee155ba3939e297c3d74f65bf012b3ce6dfba94c545df6f3dc
title: IndustriesReferralMarketingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/industriesreferralmarketing-metadata-setting.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/industriesreferralmarketing-metadata-setting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5a845ea50af96bfcecf355894c4189dccdfaa9a702140d0178507df8f182278f
products:
  - Marketing
---

# IndustriesReferralMarketingSettings

Represents the settings to enable capabilities of Referral Marketing.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm) for more details.

## Parent Type

This type extends the [Metadata](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/metadata.htm) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

IndustriesReferralMarketingSettings values are stored in a single file named `IndustriesReferralMarketing.settings` in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

IndustriesReferralMarketingSettings components are available in API version 59.0 and later.

## Fields

### `enableMarketingCloudIntegration`

**Field Type:** boolean

**Description:** Indicates whether the capability to integrate Referral Marketing with Marketing Cloud is enabled (`true`) or not (`false`). The default value is `false`. This field is available in API version 59.0 and later.

**tip:** To enable the capability that uses Data Cloud data graphs to query for Data Cloud segments that customers belong to, see the enableSegmentQueryByDataGraph field of the [IndustriesLoyaltySettings metadata type](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/industriesloyaltysettings_metadata_api.htm) in the Loyalty Management Developer Guide.

## Declarative Metadata Sample Definition

The following is an example of a IndustriesReferralMarketingSettings component.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<IndustriesReferralMarketingSettings
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableMarketingCloudIntegration>false</enableMarketingCloudIntegration>
</IndustriesReferralMarketing>
```

The following is an example `package.xml` that references the previous definition.


```xml
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
		<members>IndustriesReferralMarketing</members>
		<name>Settings</name>
	</types>
	<version>59.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

