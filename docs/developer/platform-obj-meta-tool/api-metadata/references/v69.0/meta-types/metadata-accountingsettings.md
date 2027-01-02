---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1df2dda8e00b42e6edfdd600a87a23aa270ceb672699a48ec641b91812b72ed5
title: AccountingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountingsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e109bd98b61de36838d898362fc81907938c8187ca96301781bda2367922960
products:
  - Salesforce Platform
---

# AccountingSettings

Represents the settings for the Accounting Subledger feature.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## Manifest Access

In the package manifest, all the settings metadata types for the org are accessed using the “Settings” name. See Settings for more details.

## File Suffix and Directory Location

`AccountingSettings` values are stored in the `AccountingSettings.settings` file in the `settings` folder. The `.settings` files are different from other named components, because there is only one settings file for each settings component.

## Version

Introduced in API version 57.0.

## Fields

### enableAccountingSubledger

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Transaction Journal creation is enabled for the organization (`true`) or not (`false`).

### enableAslDataCloud

- **Type:** boolean
- **Required:** No
- **Description:** Requires Data Cloud and Accounting Subledger access.

### enableFinancePeriod

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### enablePaymentMethodAdjust

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether changes to the Payment Method generate adjustments on Transaction Journal records (`true`) or not (`false`).

### enableScheduledJob

- **Type:** boolean
- **Required:** No
- **Description:** Reserved for internal use.

### enableSkipReversalLogic

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Skip Reversal Logic is enabled (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of an AccountingSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAccountingSubledger>true</enableAccountingSubledger>
	<enableAslDataCloud>true</enableAslDataCloud>
	<enablePaymentMethodAdjust>true</enablePaymentMethodAdjust>
	<enableSkipReversalLogic>false</enableSkipReversalLogic>
</AccountingSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package
	xmlns="http://soap.sforce.com/2006/04/​metadata">
	<types>
		<members>Accounting</members>
		<name>Settings</name>
	</types>
	<version>57.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

