---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1c0b17a16c13faae8b860c9ff2c6d1a8170d4fcf1a39e3fd25db3fbf2af545d3
title: PostAuthorizationResponse Methods
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-commercepayments-postauthorizationresponse-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0727b78b7a19ae7f13137bd6617b8e15872e280164682fb9285aaed0828df8fd
products:
  - Salesforce Platform
---

# PostAuthorizationResponse Methods

Lists the methods for the `PostAuthorizationResponse`.

The following are methods for `PostAuthorizationResponse`.

-   **[setAlternativePaymentMethodResponse(AlternativePaymentMethodResponsealternativePaymentMethod)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setaltpaymentmethodresponse.md)**  


    Sets details from the gateway about the authorized alternative payment method.

-   **[setAmount(amount)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setamount.md)**  


    Sets the amount for payment authorization. Can be positive, negative, or zero.

-   **[setAsync(async)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setasync.md)**  


    Sets whether the payment capture or authorization is asynchronous (`True`) or synchronous (`False`). If `True`, then the payment or payment authorization record created has a status of `Pending`.

-   **[setAuthorizationExpirationDate(authExpDate)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepay-postauthresp-setauthexpirationdate.md)**  


    Sets the expiration date of the authorization request.

-   **[setGatewayAuthCode(gatewayAuthCode)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayauthcode.md)**  


    Sets the authorization code that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayAvsCode(gatewayAvsCode)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayavscode.md)**  


    Sets the AVS (address verification system) result code information that the gateway returned. Maximum length of 64 characters.

-   **[setGatewayDate(gatewayDate)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewaydate.md)**  


    Sets the date that the authorization occurred. Some gateways don’t send this value.

-   **[setGatewayMessage(gatewayMessage)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewaymessage.md)**  


    Sets error messages that the gateway returned for the tokenization request. Maximum length of 255 characters.

-   **[setGatewayReferenceDetails(gatewayReferenceDetails)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayreferencedetails.md)**  


    Sets any additional reference details that the gateway returned.

-   **[setGatewayReferenceNumber(gatewayReferenceNumber)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayreferencenumber.md)**  


    Sets the reference number that the gateway returned.

-   **[setGatewayResultCode(gatewayResultCode)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setgatewayresultcode.md)**  


    Sets a gateway-specific result code. The code may be mapped to a Salesforce-specific result code. Maximum length of 64 characters.

-   **[setGatewayResultCodeDescription(gatewayResultCodeDescription)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepay-postauthresp-setgatewayresultcodedesc.md)**  


    Sets a description of the gateway-specific result code that a payment gateway returned. Maximum length of 1000 characters.

-   **[setPaymentMethodDetails(paymentMethodDetails)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setpaymentmethoddetails.md)**  


    Sets details about the payment method.

-   **[setPaymentMethodTokenizationResponse(paymentMethodTokenizationResponse)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setpaymentmethodresponse.md)**  


    Sets information from the gateway about the tokenized payment method.

-   **[setSalesforceResultCodeInfo(salesforceResultCodeInfo)](https://developer.salesforce.com/docs/platform/apex-ref/references/postauthorizationresponse/apex-commercepayments-postauthorizationresponse-setsalesforceresultcodeinfo.md)**  


    Sets the Salesforce-specific result code information. Payment gateways have many response codes for payment calls. Salesforce uses the result code information to map payment gateway codes to a predefined set of standard Salesforce result codes.


