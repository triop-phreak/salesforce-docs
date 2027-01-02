---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 65d57dabef81d92246f205192b4de1d69a32a32d89f037c5fa684d51d65cf580
title: SharingSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-sharingsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-sharingsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f804caf464c1c1bc11277e8df0996f82d8b6627fbc21b34b1a801ad2dba1320d
products:
  - Salesforce Platform
---
# SharingSettings

Represents an organization’s sharing, visibility, and data access settings.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

SharingSettings values are stored in the `Sharing.settings` file in the `settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

SharingSettings

## Special Access Rules

To use SharingSettings, you need the Manage Sharing permission.

## Fields

### deferGroupMembership

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether group membership calculations are suspended (`true`) or not (`false`). This field has a default value of `false`.

**important:** The defer sharing calculation feature isn't enabled by default. To enable it for your Salesforce org, contact Salesforce Customer Support. When you change the value of this field from `true` to `false` , group membership is automatically recalculated. Sharing rules are also automatically recalculated, unless the `deferSharingRules` field is set to `true` prior to modifying `deferGroupMembership` . Depending on your org, these recalculations can take a significant amount of time to complete. If the `deferGroupMembership` field is set to `true` , you can’t change the value of `deferSharingRules` . Sharing rule calculations are suspended regardless of the value of `deferSharingRules` .

### deferSharingRules

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 49.0
- **Description:** Indicates whether sharing rule calculations are suspended (`true`) or not (`false`). This field has a default value of `false`.

**important:** The defer sharing calculation feature isn't enabled by default. To enable it for your Salesforce org, contact Salesforce Customer Support. When you change the value of this field from `true` to `false` , sharing rules are automatically recalculated. Depending on your org, this recalculation can take a significant amount of time to complete. If the `deferGroupMembership` field is set to `true` , you can’t change the value of `deferSharingRules` . Sharing rule calculations are suspended regardless of the value of `deferSharingRules` .

### enableAccountRoleOptimization

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether person roles are assigned to new site users in accounts without existing users (`true`) or if regular site roles are created for new users (`false`). This field has a default value of `false`.

### enableAssetSharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether sharing is enabled for assets (`true`) or asset access is determined by the parent object’s sharing rules (`false`). This field has a default value of `false`.

### enableCommunityUserVisibility

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether site users in the same site can see each other regardless of the organization-wide defaults (`true`) or not (`false`). This field has a default value of `false`. In orgs created in API version 47.0 and later, this setting doesn’t apply to guest users.

### enableExternalSharingModel

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether the external sharing model is enabled (`true`) or not (`false`). This field has a default value of `true` if Salesforce Experiences are enabled, and a default value of `false` if not. To use this field, you need the Customize Application permission.

### enableKeepManualSharesOnTransfer

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether manual shares on a record are retained (`true`) or not (`false`) when the record is transferred to a new owner.

### enableManagerGroups

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can share records with their managers and manager subordinates groups (`true`) or not (`false`). This field has a default value of `false`. To use this field, you need the View and Manage Users permission.

### enableManualUserRecordSharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can share their own user record (`true`) or not (`false`). This field has a default value of `false`.

### enablePartnerSuperUserAccess

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether you can grant super user access to partners in sites (`true`) or not (`false`). This field has a default value of `false`. To use this field, you need the Customize Application permission

### enablePortalUserCaseSharing

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether portal users can access related contacts for cases that they own (`true`) or not (`false`). This field has a default value of `false`.

### enablePortalUserVisibility

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether portal users in the same customer or partner portal account can see each other regardless of the organization-wide defaults (`true`) or not (`false`). This field has a default value of `false`. To enable this field, contact Salesforce Support.

### enableRemoveTMGroupMembership

- **Type:** boolean
- **Required:** No
- **Description:** Removes group membership info for the original territory management feature after migrating to Sales Territories when set to `true`. This field has a default value of `false`. Once this field is set to `true`, it can't be set to `false` again.

### enableRestrictAccessLookupRecords

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 48.0
- **Description:** Indicates whether users must have read access to a record to see the record’s name in lookup and system fields (`true`) or not (`false`). This field has a default value of `true` in Salesforce orgs created in Spring ’20 or later and a default value of `false` in all other orgs.

### enableSecureGuestAccess

- **Type:** boolean
- **Required:** No
- **Description:** When `true`, guest users have org-wide defaults set to Private. To share records with them, you must use guest user sharing rules.

As of API version 50.0, this field's value is always `true`, regardless of the value that you set. Changing its value has no effect on Salesforce, even if it reads `false`.

This change applies retroactively back to API version 47.0, when this field was first introduced. Previously, in API version 47.0 to 49.0, this field indicated whether guest users’ record access is secured (`true`) or not (`false`), and the field's default value was `false`. Now, in all API versions, this field's value is always `true`, even if it reads `false`.

### enableShareObjectReportTypes

- **Type:** boolean
- **Required:** No

### enableStandardReportVisibility

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether users can view reports based on standard report types that may expose data of users to whom they don't have access (`true`) or not (`false`). This field has a default value of `false`.

### enableTerritoryForecastManager

- **Type:** boolean
- **Required:** No
- **Description:** Indicates whether forecast managers can act as delegated administrators for territories below them in the hierarchy (`true`) or not (`false`). This field has a default value of `false`.

## Declarative Metadata Sample Definition

The following is an example of a SharingSettings

```
<?xml version="1.0" encoding="UTF-8"?>
<SharingSettings xmlns="http://soap.sforce.com/2006/04/metadata">
    <deferGroupMembership>false</deferGroupMembership>
    <deferSharingRules>false</deferSharingRules>
    <enableAccountRoleOptimization>false</enableAccountRoleOptimization>
    <enableAssetSharing>false</enableAssetSharing>
    <enableCommunityUserVisibility>false</enableCommunityUserVisibility>
    <enableExternalSharingModel>true</enableExternalSharingModel>
    <enableKeepManualSharesOnTransfer>true</enableKeepManualSharesOnTransfer>
    <enableManagerGroups>false</enableManagerGroups>
    <enableManualUserRecordSharing>true</enableManualUserRecordSharing>
    <enablePartnerSuperUserAccess>false</enablePartnerSuperUserAccess>
    <enablePortalUserCaseSharing>false</enablePortalUserCaseSharing>
    <enablePortalUserVisibility>true</enablePortalUserVisibility>
    <enableRemoveTMGroupMembership>false</enableRemoveTMGroupMembership>
    <enableRestrictAccessLookupRecords>true</enableRestrictAccessLookupRecords>
    <enableSecureGuestAccess>true</enableSecureGuestAccess>
    <enableStandardReportVisibility>false</enableStandardReportVisibility>
    <enableTerritoryForecastManager>false</enableTerritoryForecastManager>
</SharingSettings>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>Sharing</members>
        <name>Settings</name>
    </types>   
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

