---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e39970cd3446b7407086891f1c0a659fdcbc30f0f9a37e19ccb053fefe2465aa
title: InstalledPackage
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-installedpackage.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-installedpackage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dfee3a07a83e978824470ab141cfcb37758d246096d97b4a53c85fdc9b5d2a72
products:
  - Salesforce Platform
---

# InstalledPackage

Represents a first-generation managed package to be installed or uninstalled. Deploying a newer version of a currently installed package upgrades the package. You can install up to 20 first-generation managed packages in a single deployment. To install an unlocked or second-generation managed package, use the `sf package install` Salesforce CLI command.

**note:** You can’t deploy a package along with other metadata types. When you deploy InstalledPackage, it must be the only metadata type specified in the manifest file.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

The package is specified in the `installedPackages` directory, in a file named after the package’s namespace prefix. The file extension is `.installedPackage`.

## Version

Introduced in API version 28.0.

## Fields

### activateRSS

- **Type:** boolean
- **Required:** Yes
- **Introduced:** API version 43.0
- **Description:** Required. Determines the state of Remote Site Settings (RSS) and Content Security Policy (CSP) at the time of installing the package and must be set to either of these values.

- **true**: Keep the isActive state of any RSS or CSP in the package.
- **false**: Override the isActive state of any RSS or CSP in the package and set it to `false`.

The default value is `false`.

### password

- **Type:** string
- **Required:** No
- **Description:** Specifies the package password.

### securityType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Introduced:** API version 57.0
- **Description:** Determines user access for the installed package.

The default value is `AllUsers`.
- **Possible values:**
  - **AdminsOnly**
  - **AllUsers**

### versionNumber

- **Type:** string
- **Required:** Yes
- **Description:** Required. The version number of the package. The version number has the format `majorNumber.minorNumber.patchNumber` (for example, `2.1.3`).

## Declarative Metadata Sample Definition

The following example specifies a sample package to be installed or uninstalled.

```
<?xml version="1.0" encoding="UTF-8"?>
        <InstalledPackage xmlns="http://soap.sforce.com/2006/04/metadata">
        <versionNumber>1.0</versionNumber>
        <password>optional_password</password>
        <securityType>AdminsOnly</securityType>
        <activateRSS>true</activateRSS>
        </InstalledPackage>
```

The `securityType` field is optional. If it’s not specified, the default security type is `AllUsers`.

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

