---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6a6ac889c1a2d6ab2142b876f16e502c2364c82ec5a2fa2e717eca7be73ea33b
title: SalesforceResultCodeInfo
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-salesforceresultcodeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7fa3d63ebdb1264a38c11b030576b6ea04a3ca81d5d01814703595313a00691
products:
  - Salesforce Platform
---

# SalesforceResultCodeInfo

Stores Salesforce result code information from payment gateway adapters.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.SalesforceResultCodeInfo srci = new CommercePayments.SalesforceResultCodeInfo();`

Gateways can return the transaction result as either `CustomMetadata` or `SalesforceResultCode`.

-   **[SalesforceResultCodeInfo Constructors](#salesforceresultcodeinfo-constructors)**  


## SalesforceResultCodeInfo Constructors

The following are constructors for `SalesforceResultCodeInfo`.

-   **[SalesforceResultCodeInfo(customMetadataTypeInfo)](#salesforceresultcodeinfocustommetadatatypeinfo)**  


    Constructor for providing the `customMetadataTypeInfo` for the result of the transaction.

-   **[SalesforceResultCodeInfo(salesforceResultCode)](#salesforceresultcodeinfosalesforceresultcode)**  


    Constructor that provides the `salesforceResultCode` for the transaction result.


### SalesforceResultCodeInfo(customMetadataTypeInfo)

Constructor for providing the `customMetadataTypeInfo` for the result of the transaction.

#### Signature

`global SalesforceResultCodeInfo(commercepayments.CustomMetadataTypeInfo customMetadataTypeInfo)`



#### Parameters

-   **_customMetadataTypeInfo_**:

    Type: [CustomMetadataTypeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/custommetadatatypeinfo/apex-class-commercepayments-custommetadatatypeinfo.md#custommetadatatypeinfo-class)

    Information about

    the metadata type.


### SalesforceResultCodeInfo(salesforceResultCode)

Constructor that provides the `salesforceResultCode` for the transaction result.

#### Signature

`global SalesforceResultCodeInfo(commercepayments.SalesforceResultCode salesforceResultCode)`



#### Parameters

-   **_salesforceResultCode_**:

    Type: [SalesforceResultCode](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcode/apex-enum-commercepayments-salesforceresultcode.md)

    The enum value for the result code.


