---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 98162146cbd82feb73fcd7ae448281f293c98a2c3d5978271f30adc602b877c1
title: TrialOrgSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-trialorgsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-trialorgsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: df3c1f1f6bf00e0c0ad0afb9a8407a408a7c8f362b7c8021f3b052f457a7754a
products:
  - Salesforce Platform
---
# TrialOrgSettings

Represents the settings in a trial user’s org.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

TrialOrgSettings values are stored in the `TrialOrg.settings` file in the `settings` directory.The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 48.0.

## Special Access Rules

Access to TrialOrgSettings requires users to complete the checkout flow in Enterprise, Professional, or Essentials editions. For Essentials, you can also access TrialOrgSettings by completing step 7 of the Setup Assistant.

## Fields

### enableSampleDataDeleted

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether sample data may be deleted on trial orgs (`true`) or not (`false`). The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a TrialOrgSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<TrialOrgSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableSampleDataDeleted>false</enableSampleDataDeleted>
</TrialOrgSettings>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

