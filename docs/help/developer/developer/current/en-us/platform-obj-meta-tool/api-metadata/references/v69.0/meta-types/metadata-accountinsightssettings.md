---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62ab4fbf04340842fc77f9b665419a638a773424513ca2c8a402c8d68ad12496
title: AccountInsightsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-accountinsightssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-accountinsightssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad364fc9a059fdec99c19f0b22bfdd6c9000912cea441547a072c8c55abb10bd
products:
  - Salesforce Platform
---

# AccountInsightsSettings

Represents an org’s Einstein Account Insights settings. This setting controls features that help your reps maintain their relationships with their customers.

**note:** This metadata type has been deprecated as of API version 59.0.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

AccountInsightsSettings values are stored in the `AccountInsights.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

AccountInsightsSettings is available in API versions 48.0 to 58.0.

## Fields

### enableAccountInsights

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Account Insights is enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the AccountInsights.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<AccountInsightsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableAccountInsights>true</enableAccountInsights>
</AccountInsightsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the AccountInsights settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>AccountInsights</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

