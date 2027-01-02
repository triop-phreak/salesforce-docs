---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2646af790f525a6f4d7e912f1c1ee0b8f061894a18f78f408203ef19915bfd4
title: OpportunityScoreSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-opportunityscoresettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-opportunityscoresettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2b82486e0da93f8c3b94b69609404bcd757fa5adb65d26e48fb80463302e319c
products:
  - Salesforce Platform
---
# OpportunityScoreSettings

Represents an org’s Einstein Opportunity Scoring settings, such as whether or not Einstein Opportunity Scoring is enabled. Einstein Opportunity Scoring helps determine the likelihood of an opportunity being won.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

OpportunityScoreSettings values are stored in the `OpportunityScore.settings` file in the `settings` folder. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 49.0.

## Fields

### enableOpportunityScoring

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Einstein Opportunity Scoring is enabled (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of the OpportunityScore.settings file:

```
<?xml version="1.0" encoding="UTF-8"?>
<OpportunityScoreSettings xmlns="http://soap.sforce.com/2006/04/metadata">
	<enableOpportunityScoring>true</enableOpportunityScoring>
</OpportunityScoreSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the OpportunityScore settings metadata:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
	<types>
 <members>OpportunityScore</members>
 <name>Settings</name>
	</types>
	<version>49.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

