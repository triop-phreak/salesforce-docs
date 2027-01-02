---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f8c00e10d6d9ddb40a59f52edf4c5de1a24b9a5a326a4850fdc72305c077acba
title: setGatewayAvsCode(gatewayAvsCode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayavscode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setgatewayavscode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf578f4b29125f11edceaff1ae3ae584ded105b6d98975ca37a490e94909f173
products:
  - Salesforce Platform
---

# `setGatewayAvsCode(gatewayAvsCode)`

Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

## Signature

`public void setGatewayAvsCode(String gatewayAvsCode)`



## Parameters

-   **_gatewayAvsCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    Used to verify

    the address mapped to a payment method when the payments platform requests tokenization from the payment gateway.


## Return Value

Type: void

