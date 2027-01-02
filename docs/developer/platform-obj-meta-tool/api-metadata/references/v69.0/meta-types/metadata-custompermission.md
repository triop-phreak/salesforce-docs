---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 60f5fbe22a24cd45bd1651955267f79d3cadef386bf1f73e299d7b508ff4dfa2
title: CustomPermission
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-custompermission.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-custompermission.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b24a459ede13a4fa88ce3e2ddfdf084535514b6ba1ea6cb4f2fde3587c742a20
products:
  - Salesforce Platform
---

# CustomPermission

Represents a permission that grants access to a custom feature.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

CustomPermission components have the suffix `.customPermission` and are stored in the `customPermissions` folder.

## Version

Introduced in API version 31.0.

## Special Access Rules

As of Summer ’20 and later, only users who have one of these permissions can access this object:

- View Setup and Configuration
- Manage Session Permission Set Activations
- Assign Permission Sets

## Fields

### connectedApp

- **Type:** string
- **Required:** No
- **Description:** The name of the connected app that’s associated with this permission. Limit: 80 characters.

### description

- **Type:** string
- **Required:** No
- **Description:** The custom permission description. Limit: 255 characters.

### externalClientApplication

- **Type:** string
- **Required:** No

### isLicensed

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Read-only. Indicates whether the appropriate Salesforce license is required before accessing the permission (`true`) or not (`false`).

### label

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom permission label. Limit: 80 characters.

### requiredPermission

- **Type:** [CustomPermissionDependencyRequired[]](#custompermissiondependencyrequired-type)
- **Required:** No
- **Introduced:** API version 32.0
- **Description:** Indicates which custom permissions are required by the parent custom permission.

## CustomPermissionDependencyRequired Type

CustomPermissionDependencyRequired determines whether a custom permission is required by the parent custom permission. A required custom permission must be enabled when its parent is enabled.

### Fields

#### customPermission

- **Type:** string
- **Required:** Yes
- **Description:** Required. The custom permission name.

#### dependency

- **Type:** boolean
- **Required:** Yes
- **Description:** Required. Indicates whether this custom permission is required by the parent custom permission (`true`) or not (`false`).

## Declarative Metadata Sample Definition

The following is an example of a CustomPermission component.

```
<?xml version="1.0" encoding="UTF-8"?>
<CustomPermission xmlns="http://soap.sforce.com/2006/04/metadata">
   <connectedApp>Acme</connectedApp>
   <description>Read and edit access for Acme accounts.</description>
   <label>Acme Account Full Access</label>
   <requiredPermission>
      <customPermission>Acme_Account_Read</customPermission>
      <dependency>true</dependency>
   </requiredPermission>
</CustomPermission>
```

The following is an example `package.xml` that references the previous definition, as well as other custom permissions that are associated with a connected app.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>Acme</members>
      <name>ConnectedApp</name>
   </types>
   <types>
      <members>Acme_Account_Email_Read</members>
      <members>Acme_Account_Phone_Edit</members>
      <members>Acme_Account_Full_Access</members>
      <members>Acme_Account_Read</members>
      <name>CustomPermission</name>
   </types>
   <types>
      <members>Acme_Account_Email_Read</members>
      <members>Acme_Account_Phone_Edit</members>
      <members>Acme_Account_Full_Access</members>
      <members>Acme_Account_Read</members>
      <name>PermissionSet</name>
   </types>
   <version>68.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

