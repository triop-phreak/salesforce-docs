---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0c138706b7ce3c61f8ae2a446c0eb256c6209c09b1d165a57cb38841c4437089
title: PartyDataModelSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-partydatamodelsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-partydatamodelsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f78f975eb1240a8576658ae41bd3e7874df147d632c0c4956cb3f9576ea7dce9
products:
  - Salesforce Platform
---
# PartyDataModelSettings

Represents an organization’s party data model settings, including options around the Individual object and consent enablement.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`PartyDataModelSettingsPartyDataModel.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

PartyDataModelSettings

## Fields

### enableAutoSelectIndividualOnMerge

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the most recently modified data privacy record for the Individual is retained when merging lead, contact, and person accounts (`true`) or users must manually determine which data privacy record to retain during the merge process (`false`). This field has a default value of `false`.

### enableConsentManagement

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether data protection details are available in records (`true`) or not (`false`). This has a default value of `true`.

**note:** Setting this field to `false` purges all data protection details, such as privacy preferences and stored consent forms.

### enableIndividualAutoCreate

- **Type:** boolean
- **Required:** No
- **Version:** Deprecated in API version 48.0 and removed in API version 49.0 and later.
- **Description:** 

## Declarative Metadata Sample Definition

The following is an example of a PartyDataModelSettings

```
<?xml version="1.0" encoding="UTF-8"?>
<PartyDataModelSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <enableAutoSelectIndividualOnMerge>true</enableAutoSelectIndividualOnMerge>
    <enableConsentManagementEnabled>true</enableConsentManagementEnabled>
</PartyDataModelSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>PartyDataModel</members>
        <name>Settings</name>
    </types>
    <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

