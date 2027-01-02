---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1479e3839c54dd445c1b9a87b02066c9f6fc21c1c33787e4d6be56d9bd6896b
title: setGatewayAuthCode(gatewayAuthCode)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayauthcode.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-setgatewayauthcode.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0651a3af169f1263e632e5b6ef8b6e2f76dace608ed18859658641413b484370
products:
  - Salesforce Platform
---

# `setGatewayAuthCode(gatewayAuthCode)`

Sets the authorization code that the gateway returned. Maximum length of 64 characters.

## Signature

`global void setGatewayAuthCode(String gatewayAuthCode)`



## Parameters

-   **_gatewayAuthCode_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md)

    The authorization code returned by the gateway.


## Return Value

Type: void

