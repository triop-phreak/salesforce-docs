---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d7c61927a3e8ada38dd45e732d268f4d1b42084f13ba3871f870f77a710f10a7
title: UserManagementSettings
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-usermanagementsettings.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-usermanagementsettings.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5253cb7564c08bd2f95b1db0ac980349cc50b8f2b20ae32606e2a418d2fdcc15
products:
  - Salesforce Platform
---
# UserManagementSettings

Represents a selection of user management options that appear on the User Management Settings Setup page.

In the package manifest, all organization settings metadata types are accessed using the Settings name. See Settings for details.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

UserMangementSettings are stored in the `UserManagement.settings` directory. The `.settings` files are different from other named components because there’s only one settings file for each settings component.

## Version

Manage org-wide settings for certain options. User Management Settings are available in API version 46.0 and later.

## Fields

### enableCanAnswerContainUsername

- **Type:** boolean
- **Required:** No

### enableConcealPersonalInfo

- **Type:** boolean
- **Required:** No
- **Description:** Indicates if personal information fields in user records are hidden from external users (`true`) or not (`false`). When this field is set to `true`, 10 personal information fields are hidden. The default value is `false`. This field is unavailable for orgs created in Winter ’22 or later.

Salesforce recommends that you use the `enableEnhancedConcealPersonalInfo` field instead of `enableConcealPersonalInfo`. Before you set the `enableEnhancedConcealPersonalInfo` field to `true`, make sure that `enableConcealPersonalInfo` is set to `false`.

### enableContactlessExternalIdentityUsers

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** If `true` and your org has the External Identity license, you can create contactless users. Having users without contact information reduces the overhead of managing customers. Purchase the External Identity license to access the Customer 360 Identity product.

The default is `false`.

### enableEnhancedConcealPersonalInfo

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates if personal information fields in user records are hidden from external users (`true`) or not (`false`). When this field is set to `true`, you can choose which fields are classified as personal information and hidden on the User Management Settings Setup page. The default value is `false`. Before you set the `enableEnhancedConcealPersonalInfo` field to `true`, make sure that `enableConcealPersonalInfo` is set to `false`.

### enableEnhancedConcealPersonalInfoForGuest

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 68.0
- **Description:** Indicates whether Independent Guest Field Masking is enabled. When `true`, the `Guest_PersonalInfo_EPIM` field set determines which user fields are concealed from guest users (unauthenticated external users). Use this setting to conceal fields from guest users without changing what authenticated external users (portal users) see. Portal users remain governed by the `PersonalInfo_EPIM` field set. When `false`, the `PersonalInfo_EPIM` field set governs both guest users and portal users. To enable this setting, `enableEnhancedConcealPersonalInfo` must be `true` and Digital Experiences must be enabled. The default value is `false`.

### enableEnhancedPermsetMgmt

- **Type:** boolean
- **Required:** No
- **Description:** If you enable **Enhanced Permission Set Component Views** (`true`), you can work with permission sets more easily. For example, when you have large numbers of Apex class assignments for permission sets, you can enable a paginated result set, standard filtering, and sorting.

### enableEnhancedProfileMgmt

- **Type:** boolean
- **Required:** No
- **Description:** If you enable **Enhanced Profile Lists Views** (`true`), you can quickly view, customize, and edit list data.

### enableEnhcUiUserAccessPolicies

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 60.0
- **Description:** Indicates whether you create and manage user access policies through an improved user interface (`true`) or not (`false`). The default value is `false`. If user access policies aren’t enabled, this field has no effect. If user access policies are enabled, this field is automatically set to `true`, but you can change it to `false`.

### enableNewProfileUI

- **Type:** boolean
- **Required:** No
- **Description:** If you enable **Enhanced Profile User Interface** (`true`), you can use the streamlined, enhanced profile user interface to browse, search, and modify settings. You can use only one user interface at a time.

### enableProfileFiltering

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** With profile filtering enabled (`true`), you can restrict who sees profile names to the users who require the access for their job roles. If profile filtering is disabled (`false`), users can see all profiles in a Salesforce org, regardless of which permissions they have.

Profile names are also exposed when users with permissions to perform the following tasks take these actions:

- Create a tab or record type with a wizard step that includes the assignment of tabs and record types to profiles.
- Configure a login flow where viewing profile lists is required to make flow associations.
- Set up delegated admins where looking up profiles is needed to identify assignable profiles.
- Administer an org as a delegated customer admin.
- Administer an org as a delegated admin to view and assign profiles of the delegated group.

### enableRestrictEmailDomains

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 53.0
- **Description:** Indicates whether the Email Domain Allowlist is visible (`true`) or hidden (`false`) in Setup. The default value is `false`.

### enableScrambleUserData

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 47.0
- **Description:** If you enable **Let Users Scramble Their User Data** (`true`), users can request that Salesforce remove all their personal data. Because Salesforce can’t delete information, it scrambles their data. Scrambling a user’s data is unrecoverable. So this org-wide setting serves as an extra precaution. If a user requests it, you scramble the data programmatically with the `obfuscateUser` Apex method. You can use the method, for example, in a custom Apex trigger, workflow, or the Developer Console.

### enableUserSelfDeactivate

- **Type:** boolean
- **Required:** No
- **Description:** If you enable **User Self Deactivate** (`true`), users can deactivate their Experience Cloud site or Chatter accounts.

### enhancedPermSetList

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether you manage permission sets with an updated user interface on the Permissions Setup page (`true`) or not (`false`). The default value is `false`.

### enhancedUserListView

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether you manage users with an updated user interface on the Users Setup page (`true`) or not (`false`). The default value is `false`.

### enhancedUserRoleListView

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 63.0
- **Description:** Indicates whether you manage roles with an updated user interface on the Roles Setup page (`true`) or not (`false`). The default value is `false`.

### groupSummaryUIEnhancement

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 62.0
- **Description:** Indicates whether you use an improved user interface to add or remove public group members through the group’s summary page `true` or not (`false`). If this field is set to `true`, you can still manage public group membership through the group’s detail page. The default value is `true`.

### permsetsInFieldCreation

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 56.0
- **Description:** If `true`, users can assign field-level security to permission sets instead of to profiles when creating a field on an object, setting field-level security on a field, or changing a field type on a field. The default is `false`.

### personalScopeAccessEnabled

- **Type:** boolean
- **Required:** No

### psaExpirationUIEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 52.0
- **Description:** Indicates if admins can use an updated user interface that includes an assignment expiration for permission sets and permission set groups (`true`) or not (`false`). The default value is `false`.

### restrictedProfileCloning

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 50.0
- **Description:** When enabled (`true`), only permissions accessible to your org are enabled when you clone profiles. When disabled (`false`), all permissions currently enabled in the source profile are also enabled for the cloned profile, even if your org can't currently access them.

### userAccessPoliciesEnabled

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 58.0
- **Description:** Indicates if user access policies are enabled (`true`) or not (`false`). With user access policies, you can automate and migrate your users’ assignments to managed package licenses, permission sets, and other access mechanisms based on criteria that you set. The default value is `false`.

### userFieldHistoryTracking

- **Type:** boolean
- **Required:** No
- **Introduced:** API version 64.0
- **Description:** Indicates if user field history tracking is enabled (true) or not (false). With user field history tracking, you can keep track of changes in user fields. The default value is `false`.

## Declarative Metadata Sample Definition

The following is an example of a UserManagementSettings component.

```
<?xml version="1.0" encoding="UTF-8"?>
<UserManagementSettings xmlns="http://soap.sforce.com/2006/04/metadata" 
xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
    <enableConcealPersonalInfo>false</enableConcealPersonalInfo>
    <enableContactlessExternalIdentityUsers>false</enableContactlessExternalIdentityUsers>
    <enableEnhancedConcealPersonalInfo>true</enableEnhancedConcealPersonalInfo>
    <enableEnhancedPermsetMgmt>false</enableEnhancedPermsetMgmt>
    <enableEnhancedProfileMgmt>true</enableEnhancedProfileMgmt>
    <enableNewProfileUI>false</enableNewProfileUI>
    <enableProfileFiltering>false</enableProfileFiltering>
    <enableRestrictEmailDomains>true</enableRestrictEmailDomains>
    <enableScrambleUserData>false</enableScrambleUserData>
    <enableUserSelfDeactivate>false</enableUserSelfDeactivate>
    <enhancedPermSetList>true</enhancedPermSetList>
    <enhancedUserListView>true</enhancedUserListView>
    <enhancedUserRoleListView>true</enhancedUserRoleListView>
    <groupSummaryUIEnhancement>true</groupSummaryUIEnhancement>
    <restrictedProfileCloning>true</restrictedProfileCloning>
    <userAccessPoliciesEnabled>true</userAccessPoliciesEnabled>
</UserManagementSettings>
```

The following is an example `package.xml` manifest that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>UserManagement</members>
        <name>Settings</name>
    </types>
    <version>53.0</version>
</Package>
```

## Wildcard Support in the Manifest File

The wildcard character `*` (asterisk) in the `package.xml` manifest file doesn’t apply to metadata types for feature settings. The wildcard applies only when retrieving all settings, not for an individual setting. For details, see [Settings](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_settings.htm). For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

