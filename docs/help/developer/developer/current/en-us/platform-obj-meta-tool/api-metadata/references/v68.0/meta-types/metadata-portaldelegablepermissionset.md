---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2577af4da3a3a78145fdd0ff7a90bc56ab69e332000937d3a7ae267c21bb0252
title: PortalDelegablePermissionSet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-portaldelegablepermissionset.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-portaldelegablepermissionset.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4902edd048d76d2fe4441d77900a82171ed5ee7b09b2bd29aadd7009674c1cb2
products:
  - Salesforce Platform
---
# PortalDelegablePermissionSet

Represents the org-level permission sets that can be assigned to a particular profile for external users or shoppers in a store after enabling the Delegable Administration perm.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

PortalDelegablePermissionSet components have the suffix `.portaldelegablepermissionset` and are stored in the `portaldelegablepermissionsets` folder.

## Version

Introduced in API version 56.0.

## Fields

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** An auto-generated value that doesn’t impact the behavior of the metadata type.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. The label for the service that appears to users.

### permissionSet

- **Type:** string
- **Required:** Yes
- **Description:** Required. Foreign key to the [permissionSet](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-permissionset.md) entity.

### profile

- **Type:** string
- **Required:** Yes
- **Description:** Required. Foreign key to the [profile](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-profile.md) entity.

## Declarative Metadata Sample Definition

The following is the definition of the PortalDelegablePermissionSet entity.

```
<xsd:complexType name="PortalDelegablePermissionSet">
    <xsd:complexContent>
     <xsd:extension base="tns:Metadata">
      <xsd:sequence>
       <xsd:element name="isProtected" minOccurs="0" type="xsd:boolean"/>
       <xsd:element name="masterLabel" type="xsd:string"/>
       <xsd:element name="permissionSet" type="xsd:string"/>
       <xsd:element name="profile" type="xsd:string"/>
      </xsd:sequence>
     </xsd:extension>
    </xsd:complexContent>
   </xsd:complexType>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>PortalDelegablePermissionSet</name>
    </types>
    <types>
        <members>*</members>
        <name>Profile</name>
    </types>
    <types>
        <members>*</members>
        <name>PermissionSet</name>
    </types>
<version>56.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

