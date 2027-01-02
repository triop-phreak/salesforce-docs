---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fd368d66de61984133be4cd540f56591d55ee1e968bae8547111a8ed1050a267
title: PermissionSetLicenseDefinition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-permissionsetlicensedefinition.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionsetlicensedefinition.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 618662d503295278c06830d56d801f5c37f7fc5f3a53b211c4d634d5260fb316
products:
  - Salesforce Platform
---
# PermissionSetLicenseDefinition

Represents the definition of a custom permission set license, which entitles specified features in a package.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

`PermissionSetLicenseDefinition` components have the suffix `.permissionSetLicenseDefinition` and are stored in the `permissionSetLicenseDefinitions` folder.

## Version

Introduced in API version 66.0.

## Fields

### componentAccess

- **Type:** PsldComponentAccess (enumeration of type string)
- **Required:** Yes
- **Description:** Required. How licensed components are accessed.
- **Possible values:**
  - **None**
  - **Namespace**

### customObjects

- **Type:** [PermissionSetLicenseDefinitionCustomObject[]](#permissionsetlicensedefinitioncustomobject-type)
- **Required:** No
- **Description:** A licensed custom object with CRUD access included in the permission set license definition.

### customPermissions

- **Type:** [PermissionSetLicenseDefinitionCustomPermission[]](#permissionsetlicensedefinitioncustompermission-type)
- **Required:** No
- **Description:** An array of licensed custom permissions included in the permission set license definition.

### defaultTrialLengthInDays

- **Type:** int
- **Required:** Yes
- **Description:** Required. Default trial length in days.

### defaultTrialLicenseCount

- **Type:** int
- **Required:** Yes
- **Description:** Required. Default number of trial licenses provisioned for a trial.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The name of the permission set license definition.

### licenseExpirationPolicy

- **Type:** LicenseExpirationPolicy (enumeration of type string)
- **Required:** No
- **Version:** This field is available in API version 55.0 through 64.0.

Removed in API version 65.0 and later.
- **Description:** The license expiration policy of the custom permission set license.
- **Possible values:**
  - **AllowNamespaceAccess** — Package access isn’t blocked for existing users when all custom permission set licenses expire.
  - **BlockNamespaceAccess** — Package access is blocked for existing users when all custom permission set licenses expire. This is the default value.

### userLicenseRestrictions

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** The user license categories that can be assigned the custom permission set license. If no user license categories are specified, all users can be assigned the license. Possible values include:

For more information, see [Understand Permission Set Licenses](https://developer.salesforce.com/docs/platform/isvforce/guide/gtm-app-psl-understand.html)
- **Possible values:**
  - **${communities}**
  - **${communitiesLogin}**
  - **${customerCommunities}**
  - **${customerCommunitiesLogin}**
  - **${internal}**
  - **${partnerCommunity}**
  - **${partnerCommunityLogin}**
  - **${platform}**

## PermissionSetLicenseDefinitionCustomObject Type

Represents one licensed custom object and the CRUD permissions the license grants.

### Fields

#### allowCreate

- **Type:** boolean
- **Required:** No
- **Description:** Allows created access.

#### allowDelete

- **Type:** boolean
- **Required:** No
- **Description:** Allows delete access.

#### allowRead

- **Type:** boolean
- **Required:** No
- **Description:** Allows read access.

#### allowUpdate

- **Type:** boolean
- **Required:** No
- **Description:** Allows update access.

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label of the licenced custom object. Must include the `__c` suffix in the metadata. For example: `Widget__c`. The value is stored internally without the suffix, with the value added on retrieve.

## PermissionSetLicenseDefinitionCustomPermission Type

Represents a licensed custom permission included in the permission set license definition.

### Fields

#### name

- **Type:** string
- **Required:** Yes
- **Description:** Label of the licensed custom permission. This field must be a reference to a [CustomPermission](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-custompermission.md) that has the `isLicensed` field set to `true`.

## Declarative Metadata Sample Definition

The following is an example of a PermissionSetLicenseDefinition component.

```
<?xml version="1.0" encoding="UTF-8"?>
<PermissionSetLicenseDefinition xmlns="http://soap.sforce.com/2006/04/metadata">
    <componentAccess>Namespace</componentAccess>
    <customObjects>
        <allowCreate>false</allowCreate>
        <allowDelete>false</allowDelete>
        <allowRead>true</allowRead>
        <allowUpdate>false</allowUpdate>
        <name>Widget__c</name>
    </customObjects>
    <defaultTrialLengthInDays>30</defaultTrialLengthInDays>
    <defaultTrialLicenseCount>10</defaultTrialLicenseCount>
    <label>Base</label>
    <userLicenseRestrictions>${internal}</userLicenseRestrictions>
</PermissionSetLicenseDefinition>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PermissionSetLicenseDefinition</name>
    </types>
    <version>66.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

