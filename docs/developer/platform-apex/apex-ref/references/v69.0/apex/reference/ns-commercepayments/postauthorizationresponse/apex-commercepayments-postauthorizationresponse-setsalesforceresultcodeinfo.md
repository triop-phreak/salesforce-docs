---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cddd1da7471d10b1d84005a1ffcf5c4b1580048153f411f7a99fe71be16fe611
title: setSalesforceResultCodeInfo(salesforceResultCodeInfo)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setsalesforceresultcodeinfo.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setsalesforceresultcodeinfo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c7bebc6c3e6afd8b81180537c5d7750c2e0937a6a0a3c1f0fe9347a3b462617b
products:
  - Salesforce Platform
---

# `setSalesforceResultCodeInfo(salesforceResultCodeInfo)`

Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.

## Signature

`public void setSalesforceResultCodeInfo(commercepayments.SalesforceResultCodeInfo salesforceResultCodeInfo)`



## Parameters

-   **_salesforceResultCodeInfo_**:

    Type: commercepayments.[SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md)

    Description of the Salesforce result code value.


## Return Value

Type: void

