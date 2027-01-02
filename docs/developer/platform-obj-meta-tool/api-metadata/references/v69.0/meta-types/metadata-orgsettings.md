---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68f0d27021b63608dff75f15299711ecb2772231f7a40cca7cd650a1ca128d59
title: OrgSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-orgsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-orgsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6070bb08c7f9e7c69fa8ed3561ed0a9453fa2c5399ae3dca0cff2b8f1386e6f9
products:
  - Salesforce Platform
---
# OrgSettings

Represents the settings for org-wide functionality that isn’t associated with any specific feature.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

An OrgSettings component file has the suffix `.settings` and is stored in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Introduced in API version 46.0.

Before API version 51.0, the fields `enableExtendedMailMerge` and `saveMailMergeDocsAsSalesforceDocs` were found within OrgSettings components. In API version 51.0 and later, those fields are found within [MailMergeSettings](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mailmergesettings.md).

## Fields

### enableCustomerSuccessPortal

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether Customer Portal is enabled (`true`) or not (`false`).

### enableIncludeContractStatus

- **Type:** boolean
- **Required:** No

### enableMakeDeploymentsMandatory

- **Type:** boolean
- **Required:** No

### enableManageSelfServiceUsers

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether mass management of self-service users is enabled through the Self-Service Portal (`true`) or not (`false`).

### enableOrgFeedSentimentAnalysis

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether feed sentiment analysis is enabled for the org (`true`) or not (`false`).

### enableRADeploymentAttributeOnly

- **Type:** boolean
- **Required:** No

### enableResetDivisionOnLogin

- **Type:** boolean
- **Required:** No

## Declarative Metadata Sample Definition

The following is an example of a OrgSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<OrgSettings xmlns="http://soap.sforce.com/2006/04/metadata" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <enableCustomerSuccessPortal>false</enableCustomerSuccessPortal>
    <enableMakeDeploymentsMandatory>true</enableMakeDeploymentsMandatory>
    <enableManageSelfServiceUsers>false</enableManageSelfServiceUsers>
    <enableOrgFeedSentimentAnalysis>false</enableOrgFeedSentimentAnalysis>
    <enableRADeploymentAttributeOnly>true</enableRADeploymentAttributeOnly>
</OrgSettings>
```

## Example Package Manifest

The following is an example package manifest used to deploy or retrieve the org settings metadata for an organization:

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
 <types>
 <members>Org</members>
 <name>Settings</name>
 </types>
 <version>47.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

