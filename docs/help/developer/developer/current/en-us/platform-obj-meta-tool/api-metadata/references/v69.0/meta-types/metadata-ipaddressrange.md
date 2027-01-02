---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3dfeef9fe632bb3892c8213f44ca01cff5cab2873e8a3abe7ecf4bd10f2d602a
title: IPAddressRange
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types/metadata-ipaddressrange.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-ipaddressrange.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 879297c9a741697bbb6a3fc2beda3d97a45e3e80a257d4712321ce8529f6df33
products:
  - Salesforce Platform
---

# IPAddressRange

Represents a range of IP addresses to include in or exclude from the specified feature.

## Parent Type

This type extends [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) and inherits its fields.

## File Suffix and Directory Location

IP Address Range components have the suffix `.IPAddressRange` and are stored in the `IPAddressRanges` folder.

## Version

Introduced in API version 52.0.

## Special Access Rules

To access IpAddressRange, enable the HtmlEmail permission in your org.

## Fields

### description

- **Type:** string
- **Required:** No
- **Description:** Not required. The description of the IP address range. For example, the name of the company that owns the IP address range.

### developerName

- **Type:** string
- **Required:** No
- **Description:** Not required. Gives you a way to distinguish ipAddressRange entries among developers in your org.

### endIpAddress

- **Type:** string
- **Required:** Yes
- **Description:** The end of the IP address range. Must be an IPv4 or IPv6 Internet address and equal to or greater than the `startIpAddress`.

### ipAddressFeature

- **Type:** IPAddressFeature (enumeration of type string)
- **Required:** Yes
- **Description:** The feature that uses the range of IP addresses. Possible values are:

### ipAddressUsageScope

- **Type:** IPAddressUsageScope (enumeration of type string)
- **Required:** Yes
- **Description:** Whether the specified IP addresses are included or excluded. Possible values are:

### isProtected

- **Type:** boolean
- **Required:** No
- **Description:** Whether the specified IP address range is protected. The default is `false`.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Master label for the IP address range. This internal label doesn’t get translated.

### startIpAddress

- **Type:** string
- **Required:** Yes
- **Description:** The start of the IP address range. Must be an IPv4 or IPv6 Internet address and equal to or smaller than the `endIpAddress`.

## Declarative Metadata Sample Definition

The following is an example of an `ipAddressName` component.

```
<?xml version="1.0" encoding="UTF-8"?>
<IPAddressRange xmlns="http://soap.sforce.com/2006/04/metadata">
    <description>Filter emails from google.com</description>
    <endIpAddress>221.224.222.158</endIpAddress>
    <ipAddressFeature>EmailIpFiltering</ipAddressFeature>
    <ipAddressUsageScope>Exclusion</ipAddressUsageScope>
    <masterLabel>MasterLabelValue</masterLabel>
    <startIpAddress>221.224.0.158</startIpAddress>
    <isProtected>false</isProtected>
</IPAddressRange>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>IPAddressRange</name>
    </types>
    <version>1.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type doesn’t support the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/file_based_zip_file.htm).

