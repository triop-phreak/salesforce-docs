---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb58fcff337bee0466b10dc38deb2910a4c0117e1c7f968954529e68c539d870
title: DelegateGroup
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-delegategroup.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-delegategroup.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 33b8c1fe5b68c5ef70b31ce76f84abf25453f3a8e6544dd89a087264eeb630a3
products:
  - Salesforce Platform
---

# DelegateGroup

Represents a group of users who have the same administrative privileges. These groups are different from public groups used for sharing.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

DelegateGroup components have the suffix `.delegateGroup` and are stored in the `delegateGroups` folder. The file prefix must match the developer name of the delegate group. For example, a delegate group with a developer name of MyDelegateGroup would have a file name of `MyDelegateGroup.delegateGroup`.

## Version

Introduced in API version 36.0.

## Special Access Rules

Only users with the “View Setup and Configuration” permission can be delegated administrators. As of Spring ’20 and later, only users with “View Setup” or “Configuration” permission can access this object.

## Fields

### customObjects

- **Type:** string[]
- **Required:** No
- **Description:** The custom objects associated with the group. Delegated administrators can customize nearly every aspect of each of those custom objects, including creating a custom tab. However, they can’t create or modify relationships on the objects or set organization-wide sharing defaults. Delegated administrators must have access to custom objects to access the merge fields on those objects from formulas.

### groups

- **Type:** string[]
- **Required:** No
- **Description:** The groups with users assigned by delegated administrators.

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The delegated group’s non-API name.

### loginAccess

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Allows users in this group to log in as users in the role hierarchy that they administer (`true`) or not (`false`). Depending on your organization settings, individual users must grant login access to allow their administrators to log in as them.

### permissionSetGroups

- **Type:** string[]
- **Required:** No
- **Description:** The permission set groups that can be assigned to users in specified roles and all subordinate roles by delegated administrators.

### permissionSets

- **Type:** string[]
- **Required:** No
- **Description:** The permission sets that can be assigned to users in specified roles and all subordinate roles by delegated administrators.

### profiles

- **Type:** string[]
- **Required:** No
- **Description:** The profiles that can be assigned to users by delegated administrators.

### roles

- **Type:** string[]
- **Required:** No
- **Description:** The roles and subordinates for which delegated administrators of the group can create and edit users.

## Declarative Metadata Sample Definition

The following is an example of a DelegateGroup component.

```
<?xml version="1.0" encoding="UTF-8"?>
<DelegateGroup xmlns="http://soap.sforce.com/2006/04/metadata">
    <label>MyDelegateGroup</label>
    <loginAccess>true</loginAccess>
    <name>MyDelegateGroup</name>
    <profiles>Chatter Free User</profiles>
    <profiles>Chatter Moderator User</profiles>
    <profiles>Marketing User</profiles>
    <permissionSetGroups>My Permission Set Group</permissionSetGroups>
    <permissionSets>My Permset</permissionSets>
    <roles>LesserBossMan</roles>
</DelegateGroup>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>DelegateGroup</name>
    </types>
    <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

