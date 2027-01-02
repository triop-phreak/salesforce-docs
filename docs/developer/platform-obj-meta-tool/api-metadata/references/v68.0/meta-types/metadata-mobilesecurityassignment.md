---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9897ddbe94d0d07e471ace25d41bf4674a622e325ad6021a5c1630e68511ae44
title: MobileSecurityAssignment
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-mobilesecurityassignment.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobilesecurityassignment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f9ca9d9f0b0231c77da3a1f5453055439bd97cff4bbeb06a3789ef3286dd5f8
products:
  - Salesforce Platform
---
# MobileSecurityAssignment

Represents the assignment of mobile app security policies to a profile. The policies apply to the Salesforce mobile app with Enhanced Mobile App Security enabled.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MobileSecurityAssignment components have the suffix `.mobileSecurityAssignment` and are stored in the `mobileSecurityAssignments` folder.

## Version

Introduced in API version 54.0.

## Special Access Rules

The Enhanced Mobile App Security add-on subscription and the Enforce Enhanced Mobile App Security user permission are required to use this metadata type.

## Fields

### connectedApplication

- **Type:** string
- **Required:** No
- **Description:** The name of the connected app that’s associated with the mobile security policies assignment.

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type. The default is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A user-friendly name for MobileSecurityAssignment, which is defined when the MobileSecurityAssignment component is created.

### profile

- **Type:** string
- **Required:** No
- **Description:** The profile that the mobile security policies are assigned to.

## Declarative Metadata Sample Definition

The following is an example of a MobileSecurityAssignment component.

```
<?xml version="1.0" encoding="UTF-8"?>
<MobileSecurityAssignment xmlns="http://soap.sforce.com/2006/04/metadata">
    <connectedApplication>MyMobileConnectedApp</connectedApplication>
    <isProtected>false</isProtected>
    <masterLabel>MyMobileSecurityAssignment</masterLabel>
    <profile>admin</profile>
</MobileSecurityAssignment>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>MobileSecurityAssignment</name>
    </types>
    <version>61.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

