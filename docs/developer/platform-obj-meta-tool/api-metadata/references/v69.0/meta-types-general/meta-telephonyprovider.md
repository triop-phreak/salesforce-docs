---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7d63b5ef1cf8a277d72e00ab86a513f387db542ae8cd2946ce9239f9cc1b3b03
title: TelephonyProvider
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v69.0/meta-types-general/meta-telephonyprovider.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/meta-telephonyprovider.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 04ee557c0ded9dc4e53fd85dc4b75f8f0767561ba83d873a8b340956a582a201
products:
  - Salesforce Platform
---

# TelephonyProvider

Represents a telephony provider configuration that an org uses with Bring Your Own Carrier (BYOC).


This type extends the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type and inherits its `fullName` field.

## File Suffix and Directory Location

TelephonyProvider components have the suffix `.telephonyProvider` and are stored in the `telephonyProviders` folder.

## Version

TelephonyProvider components are available in API version 68.0 and later.

## Special Access Rules

To access TelephonyProvider, you must have the Agentforce Contact Center Admin (Salesforce Voice) permission set assigned.

## Fields

### country

- **Field Type**: ByocCountryCode( [enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Required. Specifies the country of the telephony provider.

### externalIdentifier

- **Field Type**: string
- **Description**: Specifies the ID of the telephony provider.

### fullName

- **Field Type**: string
- **Description**: Required. The unique name of the TelephonyProvider component. Inherited from the [Metadata](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadata.md) metadata type.

### id

- **Field Type**: string
- **Description**: Specifies the ID of the TelephonyProvider record.

### masterLabel

- **Field Type**: string
- **Description**: Required. Specifies the label for the telephony provider.

### providerName

- **Field Type**: string
- **Description**: Required. Specifies the name of the telephony provider.

### trunkType

- **Field Type**: TrunkType( [enumeration](https://developer.salesforce.com/docs/platform/guides/introduction/meta-objects-intro.md#enumeration-fields) of type string)
- **Description**: Required. Specifies the trunk type of the telephony provider.
- **Possible values**:

  - `Trusted`
  - `Secondary`

## Declarative Metadata Sample Definition

A sample XML definition of a TelephonyProvider component is shown here.



```nolang
<telephonyProvider>
    <fullName>MyTelephonyProvider</fullName>
    <country>US</country>
    <externalIdentifier>sampleValue</externalIdentifier>
    <id>sampleValue</id>
    <masterLabel>sampleValue</masterLabel>
    <providerName>sampleValue</providerName>
    <trunkType>Trusted</trunkType>
</telephonyProvider>
```

The following `package.xml` manifest retrieves the TelephonyProvider component.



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
      <name>TelephonyProvider</name>
   </types>
   <version>XX.0</version>
</Package>
```

## Wildcard Support in the Manifest File

This metadata type supports the wildcard character `*` (asterisk) in the `package.xml` manifest file. For information about using the manifest file, see [Deploying and Retrieving Metadata with the Zip File](https://developer.salesforce.com/docs/platform/guides/using/file-based-zip-file.md).
