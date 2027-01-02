---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70377d1d4068b6a27bbfda8146e49af01422364536de06162ae97662bec7bad6
title: PostAuthorizationResponse Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-class-commercepayments-postauthorizationresponse.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-postauthorizationresponse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d8bb582dd8202299f14e145b650d3cc202e87a3ee268b4e18b96b2eaf395e21e
products:
  - Salesforce Platform
---

# PostAuthorizationResponse Class

Response sent by the payment gateway adapter for a postauthorization service.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

This class extends [AbstractTransactionResponse](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttransactionresponse/apex-class-commercepayments-abstracttransactionresponse.md). The constructor of this class takes no arguments. For example:

`CommercePayments.PostAuthorizationResponse authr = new CommercePayments.PostAuthorizationResponse();`

Contains information about the payment gateway’s response following an authorization transaction. The gateway adapter uses the payment gateway’s response to populate the `PostAuthorizationResponse` fields. The payments platform uses the information from this class to settle the transaction.

-   **[PostAuthorizationResponse Methods](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-methods.md)**  


    Lists the methods for the `PostAuthorizationResponse`.


