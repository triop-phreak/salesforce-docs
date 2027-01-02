---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0efbd2502b971e07ed3ec3206038c36a139fe7bce353c37a8838d4498ba2d8a9
title: CommercePayments Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/apex-namespace-commercepayments.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-commercepayments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 952c4ab96cd3f4766258ef3c23cac665f2671da7d35a17ad0de547d1f22d271d
products:
  - Salesforce Platform
---

# CommercePayments Namespace

Use the `CommercePayments` namespace to provide a safe and customizable platform for managing customer payments and refunds.

To review `CommercePayments` use cases and walkthroughs, go to [Use Cases for the CommercePayments Namespace](https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-commercepayments-use-cases.html).

The following are the classes in the `CommercePayments` namespace.

-   **[AbstractResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/abstractresponse/apex-class-commercepayments-abstractresponse.md#abstractresponse-class)**  


    Contains the normalized response fields from payment gateways that are common to all the other gateway responses.

-   **[AbstractTransactionResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/abstracttransactionresponse/apex-class-commercepayments-abstracttransactionresponse.md#abstracttransactionresponse-class)**  


    Abstract class for storing normalized information sent from payment gateways about a payment transaction. Holds the common response fields sent from payment gateways for authorization, sale, capture, and refund transactions.

-   **[AccountType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/accounttype/apex-enum-commercepayments-accounttype.md)**  


    Specifies the account type.

-   **[AccountHolderType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/accountholdertype/apex-enum-commercepayments-accountholdertype.md)**  


    Specifies the type of the account holder.

-   **[AddressRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/addressrequest/apex-class-commercepayments-addressrequest.md#addressrequest-class)**  


    Contains address request data that is sent to a gateway adapter during a service call.

-   **[AlternativePaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/alternativepaymentmethodrequest/apex-class-commercepayments-alternativepaymentmethodrequest.md#alternativepaymentmethodrequest-class)**  


    The class contains information about the alternative payment method that are required for a gateway to process the request.

-   **[AlternativePaymentMethodResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/alternativepaymentmethodresponse/apex-class-commercepayments-alternativepaymentmethodresponse.md#alternativepaymentmethodresponse-class)**  


    The class contains the response details of the alternative payment method.

-   **[AuditParamsRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/auditparamsrequest/apex-class-commercepayments-auditparamsrequest.md#auditparamsrequest)**  


    `AuditParamsRequest` is used for audit parameters in a transaction request. This is an abstract request class that is extended by the `BaseRequest` class.

-   **[AuthApiPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/authapipaymentmethodrequest/apex-class-commercepayments-authapipaymentmethodrequest.md#authapipaymentmethodrequest-class)**  


    Sends information about a payment method to a gateway adapter during an authorization service call.

-   **[AuthorizationRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/authorizationrequest/apex-class-commercepayments-authorizationrequest.md#authorizationrequest-class)**  


    Sends information about an authorization request to a gateway adapter during a service call. This class extends the `BaseRequest` class and inherits all its methods.

-   **[AuthorizationResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/authorizationresponse/apex-class-commercepayments-authorizationresponse.md#authorizationresponse-class)**  


    Response sent by the payment gateway adapter for an authorization service.

-   **[AuthorizationReversalRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/authorizationreversalrequest/apex-class-commercepayments-authorizationreversalrequest.md#authorizationreversalrequest-class)**  


    Sends information about an authorization reversal request to a gateway adapter during a service call.

-   **[AuthorizationReversalResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/authorizationreversalresponse/apex-class-commercepayments-authorizationreversalresponse.md#authorizationreversalresponse-class)**  


    Response sent by the payment gateway following a payment authorization reversal service.

-   **[BankType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/banktype/apex-enum-commercepayments-banktype.md)**  


    Specifies the bank type.

-   **[BankPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/bankpaymentmethodrequest/apex-class-commercepayments-bankpaymentmethodrequest.md#bankpaymentmethodrequest-class)**  


    Sends data related to a bank payment method to a gateway adapter during a service call.

-   **[BankPaymentMethodResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/bankpaymentmethodresponse/apex-class-commercepayments-bankpaymentmethodresponse.md#bankpaymentmethodresponse-class)**  


    This class contains information about the bank payment method response. The gateway adapter reads the gateway response and generates a `BankPaymentMethodResponse`, populating the required fields to create a bank payment method.

-   **[BaseApiPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/baseapipaymentmethodrequest/apex-class-commercepayments-baseapipaymentmethodrequest.md#baseapipaymentmethodrequest-class)**  


    Abstract class used to send information about a payment method to a gateway adapter during a service call.

-   **[BaseNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/basenotification/apex-class-commercepayments-basenotification.md#basenotification-class)**  


    Abstract class for storing notification information sent from payment gateways.

-   **[BasePaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/basepaymentmethodrequest/apex-class-commercepayments-basepaymentmethodrequest.md#basepaymentmethodrequest-class)**  


    Abstract class for storing information about payment methods.

-   **[BaseRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/baserequest/apex-class-commercepayments-baserequest.md#baserequest-class)**  


    `BaseRequest` is extended by all the request classes.

-   **[CaptureNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/capturenotification/apex-class-commercepayments-capturenotification.md#capturenotification-class)**  


    When a payment gateway sends a notification for a capture transaction, the payment gateway adapter creates the `CaptureNotification` object to store information about the notification.

-   **[CaptureRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/capturerequest/apex-class-commercepayments-capturerequest.md#capturerequest-class)**  


    Represents a capture request. This class extends the `BaseRequest` class and inherits all its methods.

-   **[CaptureResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/captureresponse/apex-class-commercepayments-captureresponse.md#captureresponse-class)**  


    The payment gateway adapter sends this response for the capture request type. This class extends `AbstractResponse` and inherits its methods.

-   **[CardCategory Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-commercepayments-cardcategory.md)**  


    Defines whether the payment method represents a credit card or a debit card.

-   **[CardPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)**  


    Sends data related to a card payment method to a gateway adapter during a service call.

-   **[CardPaymentMethodResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/cardpaymentmethodresponse/apex-class-commercepayments-cardpaymentmethodresponse.md#cardpaymentmethodresponse-class)**  


    This class contains details about the card payment method.

-   **[CardType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/cardtype/apex-enum-commercepayments-cardtype.md)**  


    Specifies the credit card issuer.

-   **[CustomMetadataTypeInfo Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/custommetadatatypeinfo/apex-class-commercepayments-custommetadatatypeinfo.md#custommetadatatypeinfo-class)**  


    Access information about custom metadata. The `PaymentGatewayAdapter` can send `CustomMetadataTypeInfo` to transaction requests through the response object’s `SalesforceResultCodeInfo`.

-   **[EnhancedPaymentDataInput Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/enhancedpaymentdatainput/apex-class-commercepayments-enhancedpaymentdatainput.md#enhancedpaymentdatainput-class)**  


    Sends enhanced payment data, including Level 2 and Level 3 fields, to the gateway adapter as part of the service call.

-   **[GatewayErrorResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/gatewayerrorresponse/apex-class-commercepayments-gatewayerrorresponse.md#gatewayerrorresponse-class)**  


    Use to respond with an error indication following errors from the `PaymentGateway` adapter, such as request-forbidden responses, custom validation errors, or expired API tokens.

-   **[GatewayNotificationResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/gatewaynotificationresponse/apex-class-commercepayments-gatewaynotificationresponse.md#gatewaynotificationresponse-class)**  


    When the payment gateway sends a notification to the payments platform, the platform responds with a `GatewayNotificationResponse` indicating whether the platform succeeded or failed at receiving the notification.

-   **[GatewayResponse Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/gatewayresponse/apex-interface-commercepayments-gatewayresponse.md#gatewayresponse-interface)**  


    Generic payment gateway response interface. This class extends the [`CaptureResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/captureresponse/apex-class-commercepayments-captureresponse.md#captureresponse-class), [`AbstractTransactionResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/abstracttransactionresponse/apex-class-commercepayments-abstracttransactionresponse.md#abstracttransactionresponse-class), and [`AbstractResponse`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/abstractresponse/apex-class-commercepayments-abstractresponse.md#abstractresponse-class) classes and inherits all their properties. It has no unique methods or parameters.

-   **[NotificationClient Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/notificationclient/apex-class-commercepayments-notificationclient.md#notificationclient-class)**  


    Communicates with the payment platform regarding the gateway’s notification.

-   **[NotificationSaveResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/notificationsaveresult/apex-class-commercepayments-notificationsaveresult.md#notificationsaveresult-class)**  


    Contains the result of the payment platform’s attempt to record data from the gateway’s notification.

-   **[NotificationStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/notificationstatus/apex-enum-commercepayments-notificationstatus.md)**  


    Shows whether the payments platform successfully received the notification from the gateway.

-   **[PaymentGatewayAdapter Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentgatewayadapter/apex-interface-commercepayments-paymentgatewayadapter.md#paymentgatewayadapter-interface)**  


    `PaymentGatewayAdapters` can implement this interface in order to process requests.

-   **[PaymentGatewayAsyncAdapter Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentgatewayasyncadapter/apex-interface-commercepayments-paymentgatewayasyncadapter.md#paymentgatewayasyncadapter-interface)**  


    Implement the interface to allow customers to process payments asynchronously.

-   **[PaymentGatewayContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentgatewaycontext/apex-class-commercepayments-paymentgatewaycontext.md#paymentgatewaycontext-class)**  


    Wraps the information related to a payment request.

-   **[PaymentGatewayNotificationContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentgatewaynotificationcontext/apex-class-commercepayments-paymentgatewaynotificationcontext.md#paymentgatewaynotificationcontext-class)**  


    Wraps the information related to a gateway notification.

-   **[PaymentGatewayNotificationRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentgatewaynotificationrequest/apex-class-commercepayments-paymentgatewaynotificationrequest.md#paymentgatewaynotificationrequest-class)**  


    Contains the notification request data from the gateway.

-   **[PaymentMethodDetailsResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentmethoddetailsresponse/apex-class-commercepayments-paymentmethoddetailsresponse.md#paymentmethoddetailsresponse-class)**  


    This class contains the details about the payment method.

-   **[LineItemInput Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/lineiteminput/apex-class-commercepayments-lineiteminput.md#lineiteminput-class)**  


    Sends the list of individual line items associated with the payment to the gateway adapter.

-   **[PaymentMethodIdType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentmethodidtype/apex-enum-commercepayments-paymentmethodidtype.md)**  


    Specifies the ID of the payment method type.

-   **[PaymentMethodTokenizationRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentmethodtokenizationrequest/apex-class-commercepayments-paymentmethodtokenizationrequest.md#paymentmethodtokenizationrequest-class)**  


    Stores data about a request to tokenize a card payment method. The tokenization process occurs in the payment gateway. This process replaces sensitive customer data, such as a card number or CVV, with unique identification symbols. The symbols are used while the data is handled by Salesforce, the payment gateway, and the customer bank, allowing Salesforce to store the token without storing sensitive customer data.

-   **[PaymentMethodTokenizationResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentmethodtokenizationresponse/apex-class-commercepayments-paymentmethodtokenizationresponse.md#paymentmethodtokenizationresponse-class)**  


    Gateway response sent by payment gateway adapters for the payment method tokenization request. The response includes the payment method’s token ID value.

-   **[PaymentsHttp Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/paymentshttp/apex-class-commercepayments-paymentshttp.md#paymentshttp-class)**  


    Makes an HTTP request to start the interaction with the payment gateway.

-   **[PostAuthApiPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/postauthapipaymentmethodrequest/apex-class-commercepayments-postauthapipaymentmethodrequest.md)**  


    Sends information about a payment method to a gateway adapter during a postauthorization service call.

-   **[PostAuthorizationRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/postauthorizationrequest/apex-class-commercepayments-postauthorizationrequest.md)**  


    Sends information about a postauthorization request to a gateway adapter during a service call.

-   **[PostAuthorizationResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/postauthorizationresponse/apex-class-commercepayments-postauthorizationresponse.md)**  


    Response sent by the payment gateway adapter for a postauthorization service.

-   **[ReferencedRefundNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/referencedrefundnotification/apex-class-commercepayments-referencedrefundnotification.md#referencedrefundnotification-class)**  


    When a payment gateway sends a notification for a refund transaction, the payment gateway adapter creates the `ReferencedRefundNotification` object to store information about notification.

-   **[ReferencedRefundRequest](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/referencedrefundrequest/apex-class-commercepayments-referencedrefundrequest.md#referencedrefundrequest)**  


    Access information about the referenced refund requests. Extends the `RefundRequest` class.

-   **[ReferencedRefundResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/referencedrefundresponse/apex-class-commercepayments-referencedrefundresponse.md#referencedrefundresponse-class)**  


    The payment gateway adapter sends this response for the `ReferencedRefund` request type.

-   **[RefundRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/refundrequest/apex-class-commercepayments-refundrequest.md#refundrequest-class)**  


    Sends data related to a refund to the payment gateway adapter.

-   **[RequestType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/requesttype/apex-enum-commercepayments-requesttype.md)**  


    Defines the type of payment transaction request made to the payment gateway.

-   **[RetryCategory Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/retrycategory/apex-enum-commercepayments-retrycategory.md)**  


    Specifies the retry category.

-   **[RetryDecision Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/retrydecision/apex-enum-commercepayments-retrydecision.md)**  


    Specifies the retry decision.

-   **[SaleApiPaymentMethodRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/saleapipaymentmethodrequest/apex-class-commercepayments-saleapipaymentmethodrequest.md#saleapipaymentmethodrequest-class)**  


    Sends data related to a card payment method to a gateway adapter during a sale service call.

-   **[SaleNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/salenotification/apex-class-commercepayments-salenotification.md#salenotification-class)**  


    When a payment gateway sends a notification for a sale payment, the payment gateway adapter creates the `SaleNotification` object to store information about notification.

-   **[SaleRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/salerequest/apex-class-commercepayments-salerequest.md#salerequest-class)**  


    Stores information about a sales request.

-   **[SaleResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/saleresponse/apex-class-commercepayments-saleresponse.md#saleresponse-class)**  


    Response sent by payment gateway adapters for a sales service.

-   **[SalesforceResultCode Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/salesforceresultcode/apex-enum-commercepayments-salesforceresultcode.md)**  


    Defines the gateway call status values in Salesforce based on the call status values that the payment gateway returned.

-   **[SalesforceResultCodeInfo](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/salesforceresultcodeinfo/apex-class-commercepayments-salesforceresultcodeinfo.md#salesforceresultcodeinfo)**  


    Stores Salesforce result code information from payment gateway adapters.

-   **[StandardEntryClassCode Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/standardentryclasscode/apex-enum-commercepayments-standardentryclasscode.md)**  


    Specifies the three-letter code that identifies the type of electronic payment transaction being processed within the Automated Clearing House (ACH) network.

-   **[TokenizeNotification Class](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/tokenizenotification/apex-class-commercepayments-tokenizenotification.md#tokenizenotification-class)**  


    When a payment gateway sends a notification for a payment method tokenization, the payment gateway adapter creates the `TokenizeNotification` object to store information about notification.


