---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f5e382746e4001a52810bb9cb23bde222fd6ad2f792cb136ed18f31b384e252
title: setGatewayResultCode(gatewayResultCode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayresultcode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setgatewayresultcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25253eba892e8a13d63b39621d7fb04885a83ccd920b524da51b36a6b8b8ca56
products:
  - Salesforce Platform
---

# `setGatewayResultCode(gatewayResultCode)`

Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

## Signature

`public void setGatewayResultCode(String gatewayResultCode)`



## Parameters

-   **_gatewayResultCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Gateway-specific result code.

    Must be used to map a Salesforce-specific result code.


## Return Value

Type: void

