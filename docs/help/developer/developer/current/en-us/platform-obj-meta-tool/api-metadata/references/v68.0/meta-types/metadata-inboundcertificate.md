---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06ae5fcd5f4ea5f3b3892968533cee491370ebfb7b66335fd27a2ac0a6286ab0
title: InboundCertificate
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/references/v68.0/meta-types/metadata-inboundcertificate.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-inboundcertificate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4850142b45f027815eab2b65a4efb44ada55fae25208b1cb669fba82a82d260b
products:
  - Salesforce Platform
---
# InboundCertificate

Represents a mutual authentication certificate that is imported to your Salesforce org.

**important:** Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

## Parent Type

This type extends [MetadataWithContent](https://developer.salesforce.com/docs/platform/api-metadata/references/meta-types/metadata-metadatawithcontent.md) and inherits its fields.

## File Suffix and Directory Location

InboundCertificate components have the suffix `.inboundCertificate` and are stored in the `inboundCertificates` folder.

## Special Access Rules

InboundCertificate is available when the MutualAuthentication permission is enabled in your org.

## Version

Introduced in API version 49.0.

## Fields

### expirationDate

- **Type:** date
- **Required:** Yes
- **Description:** Required. The date on which the certificate expires.

### issuer

- **Type:** string
- **Required:** Yes
- **Description:** Required. The certificate’s issuer.

### masterLabel

- **Type:** string
- **Required:** Yes
- **Description:** Required. A friendly name that you create for the certificate. Limited to 64 characters.

### serialId

- **Type:** string
- **Required:** Yes
- **Description:** Required. The serial number for the certificate.

## Declarative Metadata Sample Definition

The following is an example of an InboundCertificate component.

```
<InboundCertificate xmlns="http://soap.sforce.com/2006/04/metadata">
    <expirationDate>2021-02-04</expirationDate>
    <issuer>C=USA,ST=CA,L=San Francisco,O=Salesforce.com,OU=00Dxx0000006Jm7,CN=newTestCert</issuer>
    <masterLabel>TestMutualAuthCert2</masterLabel>
    <serialId>29161320252531323757470546071624</serialId>
</InboundCertificate>
```

The following is an example `package.xml` that references the previous definition.

```
<?xml version="1.0" encoding="UTF-8"?>
<Package xmlns="http://soap.sforce.com/2006/04/metadata">
    <types>
        <members>*</members>
        <name>InboundCertificate</name>
    </types>
    <version>49.0</version>
</Package>
```

## Usage

To prevent simple impersonation from compromising security, you can require clients and servers to prove their identity to each other with a mutual authentication certificate.

