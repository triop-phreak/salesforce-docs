---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d73bd48ef55cc28bc1f3bf217b27d99a6fde0aa9e5dfb9d440d1c3a097541e83
title: ScndTelephPrvdOtbdDtl
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/meta-scndtelephprvdotbddtl.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-scndtelephprvdotbddtl.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 904b9f32d3621def3393815b85a07c68ce50d2b3c479a8d3b02afcb090f0da3d
products:
  - Salesforce Platform
---

# ScndTelephPrvdOtbdDtl

Represents the outbound SIP routing configuration for a secondary telephony provider in Agentforce Contact Center BYOC.


This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

ScndTelephPrvdOtbdDtl components have the suffix `.scndTelephPrvdOtbdDtl` and are stored in the `scndTelephPrvdOtbdDtls` folder.

## Version

ScndTelephPrvdOtbdDtl components are available in API version 68.0 and later.

## Special Access Rules

To access ScndTelephPrvdOtbdDtl, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### customHeader

- **Field Type**: string
- **Description**: Specifies the custom SIP headers for outbound calls.

### fullName

- **Field Type**: string
- **Description**: Required. The unique name of the ScndTelephPrvdOtbdDtl component. Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type.

### hostConfig

- **Field Type**: string
- **Description**: Specifies key-value pair of IP address and port, up to 5 per record.

### id

- **Field Type**: string
- **Description**: Specifies the ID of the outbound detail for a secondary telephony provider.

### masterLabel

- **Field Type**: string
- **Description**: Required. The master label for the ScndTelephPrvdOtbdDtl.

### outboundAuthEnabled

- **Field Type**: boolean
- **Description**: Indicates whether outbound authentication is enabled (`true`) or not (`false`).

### secondaryTelephonyProvider

- **Field Type**: string
- **Description**: Specifies the associated secondary telephony provider for the outbound detail.

## Declarative Metadata Sample Definition

A sample XML definition of a ScndTelephPrvdOtbdDtl component is shown here.



```nolang
<scndTelephPrvdOtbdDtl>
    <fullName>MyScndTelephPrvdOtbdDtl</fullName>
    <customHeader>sampleValue</customHeader>
    <hostConfig>sampleValue</hostConfig>
    <id>sampleValue</id>
    <masterLabel>sampleValue</masterLabel>
    <outboundAuthEnabled>true</outboundAuthEnabled>
    <secondaryTelephonyProvider>sampleValue</secondaryTelephonyProvider>
</scndTelephPrvdOtbdDtl>
```

The following `package.xml` manifest retrieves the ScndTelephPrvdOtbdDtl component.



```nolang
<?xml version="1.0" encoding="UTF-8"?>
<!--
   ~ Copyright 2020 Salesforce, Inc.
   ~ All Rights Reserved
   ~ Company Confidential
-->
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
   <types>
      <members>*</members>
      <name>ScndTelephPrvdOtbdDtl</name>
   </types>
   <version>XX.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
