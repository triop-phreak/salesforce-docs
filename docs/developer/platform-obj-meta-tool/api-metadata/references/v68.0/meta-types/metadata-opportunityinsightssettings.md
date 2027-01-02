---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7198cf6eda9982f7b19008b1ba1f747c502e91759939eb8c3eb61703b3079993
title: OpportunityInsightsSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-opportunityinsightssettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-opportunityinsightssettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9343e050d238a9aea7ca9e28fb6254e8e26133a265d5767f099e6fbb908ddce6
products:
  - Salesforce Platform
---
# OpportunityInsightsSettings

Represents an org’s Einstein Opportunity Insights settings. This setting controls features that give you relevant updates about your opportunities.

**note:** This metadata type has been deprecated as of API version 59.0.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OpportunityInsightsSettings values are stored in the `OpportunityInsights.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

OpportunityInsightsSettings is available in API versions 48.0 to 58.0.

## Fields

### enableOpportunityInsights

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Opportunity Insights is enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the OpportunityInsights.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<OpportunityInsightsSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableOpportunityInsights>true</enableOpportunityInsights>
</OpportunityInsightsSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the OpportunityInsights settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>OpportunityInsights</members>
 <name>Settings</name>
	</types>
	<version>29.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

