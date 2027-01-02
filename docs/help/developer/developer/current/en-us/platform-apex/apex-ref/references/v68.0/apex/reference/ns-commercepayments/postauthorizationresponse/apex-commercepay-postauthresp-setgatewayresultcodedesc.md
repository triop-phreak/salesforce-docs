---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 661367e78b04f759fa2f30c3ab4c96570e3dad6b981742ba99ca88cb7872858b
title: setGatewayResultCodeDescription(gatewayResultCodeDescription)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepay-postauthresp-setgatewayresultcodedesc.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepay-postauthresp-setgatewayresultcodedesc.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 01eef60a15c4c6928d1ce30ed54456a49491a001bae0d7bf49de4065d1e7b278
products:
  - Salesforce Platform
---

# `setGatewayResultCodeDescription(gatewayResultCodeDescription)`

Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

## Signature

`public void setGatewayResultCodeDescription(String gatewayResultCodeDescription)`



## Parameters

-   **_gatewayResultCodeDescription_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Provides additional information about

    the result code and why the gateway returned the specific code. Descriptions will vary between different gateways.


## Return Value

Type: void

