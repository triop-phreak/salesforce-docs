---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a267822a931109bc44d3aa48f6608f616f07c8ece538844a15bfe3eee44011d3
title: MobileApplicationDetail
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-mobileapplicationdetail.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-mobileapplicationdetail.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9105261f276e22cfffd393806e964a4bc7a6325d2b3e891a9c42d67f4e22291
products:
  - Salesforce Platform
---
# MobileApplicationDetail

Represents the packaging attributes for a mobile connected app.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

MobileApplicationDetail components have the suffix `MobileApplicationDetail` and are stored in the `MobileApplicationDetails` folder.

## Version

Introduced in API version 47.0.

## Fields

### applicationBinaryFile

- **Type:** base64Binary
- **Required:** No
- **Description:** Base 64-encoded binary data file for the mobile app.

### applicationBinaryFileName

- **Type:** string
- **Required:** No
- **Description:** Filename for the mobile app binary data file.

### applicationBundleIdentifier

- **Type:** string
- **Required:** No
- **Description:** iOS apps only: the unique application bundle identifier.

### applicationFileLength

- **Type:** int
- **Required:** No
- **Description:** The length of the mobile app binary data file.

### applicationIconFile

- **Type:** string
- **Required:** No
- **Description:** iOS apps only: the application icon.

### applicationIconFileName

- **Type:** string
- **Required:** No
- **Description:** iOS apps only: the application icon filename.

### applicationInstallUrl

- **Type:** string
- **Required:** No
- **Description:** URL to install the mobile app.

### devicePlatform

- **Type:** DevicePlatformType (enumeration of type string)
- **Required:** Yes
- **Description:** Required. Platform that supports the mobile app.
- **Possible values:**
  - **android**
  - **ios**

### deviceType

- **Type:** string (enumeration of type string)
- **Required:** No
- **Description:** Supported device type for mobile app.
- **Possible values:**
  - **minitablet**
  - **phone**
  - **tablet**

### minimumOsVersion

- **Type:** string
- **Required:** No
- **Description:** Minimum OS version required to install the mobile app.

### privateApp

- **Type:** boolean
- **Required:** No
- **Description:** Specifies whether the mobile app is private (`true`) or not (`false`).

### version

- **Type:** string
- **Required:** Yes
- **Description:** Required. Version number of the mobile app.

## Usage

When you create a connected app in Salesforce Classic or Lightning Experience and enter mobile app settings, those settings are stored in a MobileApplicationDetail component. In this example, the metadata retrieved for a connected app includes MobileApplicationDetail metadata.

```
<?xml version="1.0" encoding="UTF-8"?>
<<ConnectedApp xmlns="http://soap.sforce.com/2006/04/metadata">
 <contactEmail>paul.chen@salesforce.com</contactEmail>
 <label>MobileApplicationDetailConnectedApp</label>
 <mobileAppConfig>
 <applicationBinaryFile></applicationBinaryFile>
 <applicationInstallUrl>https://appstore.apple.com/MobileApplicationDetail
 </applicationInstallUrl>
 <devicePlatform>ios</devicePlatform>
 <deviceType>phone</deviceType>
 <privateApp>false</privateApp>
 <version>0.0.0.0</version>
 </mobileAppConfig>
< . mobileStartUrl>https://www.salesforce.com</mobileStartUrl>
</ConnectedApp>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

