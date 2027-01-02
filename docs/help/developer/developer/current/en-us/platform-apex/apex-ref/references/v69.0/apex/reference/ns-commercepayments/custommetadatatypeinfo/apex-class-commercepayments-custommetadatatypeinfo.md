---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c10496bf4ae408572273040b8799b2500ad165fec2fd8e6aa2c23acc4769e45
title: CustomMetadataTypeInfo Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/custommetadatatypeinfo/apex-class-commercepayments-custommetadatatypeinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-custommetadatatypeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1c54796e971803fbd0d8c9dd506a34f064146163e54e9a7256c5f6f8aea974
products:
  - Salesforce Platform
---

# CustomMetadataTypeInfo Class

Access information about custom metadata. The `PaymentGatewayAdapter` can send `CustomMetadataTypeInfo` to transaction requests through the response object’s `SalesforceResultCodeInfo`.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

-   **[CustomMetadataTypeInfo Constructors](#custommetadatatypeinfo-constructors)**  

-   **[CustomMetadataTypeInfo Methods](#custommetadatatypeinfo-methods)**  


## CustomMetadataTypeInfo Constructors

The following are constructors for `CustomMetadataTypeInfo`.

-   **[CustomMetadataTypeInfo(cmtRecordId, cmtSfResultCodeFieldName)](#custommetadatatypeinfocmtrecordid-cmtsfresultcodefieldname)**  


    Constructor for providing custom metadata type information.


### CustomMetadataTypeInfo(cmtRecordId, cmtSfResultCodeFieldName)

Constructor for providing custom metadata type information.

#### Signature

`global CustomMetadataTypeInfo(String cmtRecordId, String cmtSfResultCodeFieldName)`



#### Parameters

-   **_cmtRecordId_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) ID of the matchedcustom metadata type record
-   **_cmtSfResultCodeFieldName_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Field that contains the Salesforce result code values. Belongs to the custom metadata type.

## CustomMetadataTypeInfo Methods

The following are methods for `CustomMetadataTypeInfo`.

