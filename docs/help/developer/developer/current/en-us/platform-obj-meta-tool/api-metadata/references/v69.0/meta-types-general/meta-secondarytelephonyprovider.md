---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4199451d29cfb06ebafba79ddfe9850b5e8ac91ed56608632f99109976080eb6
title: SecondaryTelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/meta-secondarytelephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-secondarytelephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6952bad7747c5e5bdf2e06205e2fe5d1fe31c89b34a2a53fa9bc2e3d2d760295
products:
  - Salesforce Platform
---

# SecondaryTelephonyProvider

Represents the SIP configuration for secondary telephony providers in Agentforce Contact Center BYOC.


This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

SecondaryTelephonyProvider components have the suffix `.secondaryTelephonyProvider` and are stored in the `secondaryTelephonyProviders` folder.

## Version

SecondaryTelephonyProvider components are available in API version 68.0 and later.

## Special Access Rules

To access SecondaryTelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### fullName

- **Field Type**: string
- **Description**: Required. The unique name of the SecondaryTelephonyProvider component. Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type.

### id

- **Field Type**: string
- **Description**: Specifies the ID of the secondary telephony provider.

### inboundAuthEnabled

- **Field Type**: boolean
- **Description**: Indicates whether inbound authentication is enabled for the secondary telephony provider (`true`) or not (`false`).

### inboundIpAllowlist

- **Field Type**: string
- **Description**: Specifies the inbound IP allowlist of the secondary telephony provider.

### masterLabel

- **Field Type**: string
- **Description**: Required. The master label for the SecondaryTelephonyProvider.

### telephonyProvider

- **Field Type**: string
- **Description**: Specifies the associated telephony provider for the secondary telephony provider.

## Declarative Metadata Sample Definition

A sample XML definition of a SecondaryTelephonyProvider component is shown here.



```nolang
<secondaryTelephonyProvider>
    <fullName>MySecondaryTelephonyProvider</fullName>
    <id>sampleValue</id>
    <inboundAuthEnabled>true</inboundAuthEnabled>
    <inboundIpAllowlist>sampleValue</inboundIpAllowlist>
    <masterLabel>sampleValue</masterLabel>
    <telephonyProvider>sampleValue</telephonyProvider>
</secondaryTelephonyProvider>
```

The following `package.xml` manifest retrieves the SecondaryTelephonyProvider component.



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
      <name>SecondaryTelephonyProvider</name>
   </types>
   <version>XX.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
