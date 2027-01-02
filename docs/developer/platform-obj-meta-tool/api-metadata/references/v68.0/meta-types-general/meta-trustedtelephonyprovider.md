---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b82dbdc71692455b1011d493475d8792f570465468bb1b8dbd80f77081620f16
title: TrustedTelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types-general/meta-trustedtelephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-trustedtelephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 822fb76595fa0901144982980124cf8e12f2eab0d1d776763f22780e6dfeed5f
products:
  - Salesforce Platform
---

# TrustedTelephonyProvider

Represents the trusted telephony carrier configuration for Agentforce Contact Center BYOC.


This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

TrustedTelephonyProvider components have the suffix `.trustedTelephonyProvider` and are stored in the `trustedTelephonyProviders` folder.

## Version

TrustedTelephonyProvider components are available in API version 68.0 and later.

## Special Access Rules

To access TrustedTelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### fullName

- **Field Type**: string
- **Description**: Required. The unique name of the TrustedTelephonyProvider component. Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type.

### id

- **Field Type**: string
- **Description**: Specifies the ID of the trusted telephony provider.

### masterLabel

- **Field Type**: string
- **Description**: Required. Specifies the master label of the trusted telephony provider.

### providerCarrier

- **Field Type**: ByocTrustedAggregator( [enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Required. Specifies the aggregator type associated with trusted telephony provider. Valid value:

  - `Bandwidth`

### telephonyProvider

- **Field Type**: string
- **Description**: Specifies the associated telephony provider for the trusted telephony provider.

## Declarative Metadata Sample Definition

A sample XML definition of a TrustedTelephonyProvider component is shown here.



```nolang
<trustedTelephonyProvider>
    <fullName>MyTrustedTelephonyProvider</fullName>
    <id>sampleValue</id>
    <masterLabel>sampleValue</masterLabel>
    <providerCarrier>Bandwidth</providerCarrier>
    <telephonyProvider>sampleValue</telephonyProvider>
</trustedTelephonyProvider>
```

The following `package.xml` manifest retrieves the TrustedTelephonyProvider component.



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
      <name>TrustedTelephonyProvider</name>
   </types>
   <version>XX.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
