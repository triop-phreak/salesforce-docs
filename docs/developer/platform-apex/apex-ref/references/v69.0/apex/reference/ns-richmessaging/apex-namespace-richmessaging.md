---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a72f5ec32a6a835f99bce4250419f26bfe8810514eebb930bcae073e8611041
title: RichMessaging Namespace
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/apex-namespace-richmessaging.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-namespace-richmessaging.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 217883941252e6fab242ced5dfaea9c412b5d6922b249009b20803a57b9c8908
products:
  - Salesforce Platform
---

# RichMessaging Namespace

Provides objects and methods for handling content in enhanced Messaging channels.

The following are the classes in the `RichMessaging` namespace.

-   **[AbstractTiming Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/abstracttiming/apex-class-richmessaging-abstracttiming.md#abstracttiming-class)**  


    Parent class for other RichMessaging timing classes.

-   **[Address Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/address/apex-class-richmessaging-address.md#address-class)**  


    Represents a postal address.

-   **[AddressableContact Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/addressablecontact/apex-class-richmessaging-addressablecontact.md#addressablecontact-class)**  


    Represents an addressable contact.

-   **[AuthRequestHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/authrequesthandler/apex-interface-richmessaging-authrequesthandler.md#authrequesthandler-interface)**  


    Use this interface to handle authorization request responses.

-   **[AuthRequestResponse Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/authrequestresponse/apex-class-richmessaging-authrequestresponse.md#authrequestresponse-class)**  


    This class contains authorization request response data.

-   **[AuthRequestResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/authrequestresult/apex-class-richmessaging-authrequestresult.md#authrequestresult-class)**  


    This class contains the result from handling the authorization request response.

-   **[AuthRequestResultStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/authrequestresultstatus/apex-enum-richmessaging-authrequestresultstatus.md)**  


    This enum describes the authentication result status.

-   **[CurrencyAmount Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/currencyamount/apex-class-richmessaging-currencyamount.md#currencyamount-class)**  


    Represents a monetary amount in a specific currency.

-   **[DeferredTiming Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/deferredtiming/apex-class-richmessaging-deferredtiming.md#deferredtiming-class)**  


    Represents timing for a transaction that occurs in the future.

-   **[MessageDefinitionInputParameter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/messagedefinitioninputparameter/apex-class-richmessaging-messagedefinitioninputparameter.md#messagedefinitioninputparameter-class)**  


    Represents a messaging component parameter value. This class is used to provide parameter payloads that can be translated to structured content payloads in rich content messages.

-   **[OrderBeneficiary Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/orderbeneficiary/apex-class-richmessaging-orderbeneficiary.md#orderbeneficiary-class)**  


    Represents the beneficiary of an order.

-   **[OrderContext Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/ordercontext/apex-class-richmessaging-ordercontext.md#ordercontext-class)**  


    Represents the context information of an order.

-   **[OrderExpiration Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/orderexpiration/apex-class-richmessaging-orderexpiration.md#orderexpiration-class)**  


    Represents the expiration information of an order.

-   **[OrderItemCategory Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/orderitemcategory/apex-enum-richmessaging-orderitemcategory.md)**  


    Represents the category of an order item.

-   **[OrderItemCommerceAttributes Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/orderitemcommerceattributes/apex-class-richmessaging-orderitemcommerceattributes.md#orderitemcommerceattributes-class)**  


    Represents the commerce attributes of an order item.

-   **[OrderItemImporter Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/orderitemimporter/apex-class-richmessaging-orderitemimporter.md#orderitemimporter-class)**  


    Represents the importer information for an order item.

-   **[OrderType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/ordertype/apex-enum-richmessaging-ordertype.md)**  


    Represents the type of an order.

-   **[PaymentCheckoutBehavior Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentcheckoutbehavior/apex-enum-richmessaging-paymentcheckoutbehavior.md)**  


    Represents the checkout behavior of a payment.

-   **[PaymentError Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymenterror/apex-class-richmessaging-paymenterror.md#paymenterror-class)**  


    Represents an error that occurred during a payment transaction.

-   **[PaymentGatewayProperties Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentgatewayproperties/apex-class-richmessaging-paymentgatewayproperties.md#paymentgatewayproperties-class)**  


    Represents gateway-specific properties for a payment.

-   **[PaymentInitiation Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiation/apex-class-richmessaging-paymentinitiation.md#paymentinitiation-class)**  


    Represents the payment initiation information for an order.

-   **[PaymentInitiationBoleto Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiationboleto/apex-class-richmessaging-paymentinitiationboleto.md#paymentinitiationboleto-class)**  


    Represents Boleto-specific payment initiation details.

-   **[PaymentInitiationGateway Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiationgateway/apex-class-richmessaging-paymentinitiationgateway.md#paymentinitiationgateway-class)**  


    Represents gateway-specific payment initiation details.

-   **[PaymentInitiationMode Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiationmode/apex-enum-richmessaging-paymentinitiationmode.md)**  


    Represents the mode used to initiate a payment.

-   **[PaymentInitiationPix Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiationpix/apex-class-richmessaging-paymentinitiationpix.md#paymentinitiationpix-class)**  


    Represents PIX-specific payment initiation details.

-   **[PaymentInitiationPixKeyType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentinitiationpixkeytype/apex-enum-richmessaging-paymentinitiationpixkeytype.md)**  


    Represents the type of PIX key used for a payment.

-   **[PaymentItemStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentitemstatus/apex-enum-richmessaging-paymentitemstatus.md)**  


    Represents the status of a payment item in payment requests sent in enhanced Messaging channels. 

-   **[PaymentLineItem Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentlineitem/apex-class-richmessaging-paymentlineitem.md#paymentlineitem-class)**  


    Represents a payment line item in payment requests sent in enhanced Messaging channels. 

-   **[PaymentMethod Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentmethod/apex-class-richmessaging-paymentmethod.md#paymentmethod-class)**  


    Represents a payment method.

-   **[PaymentMethodHint Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymentmethodhint/apex-enum-richmessaging-paymentmethodhint.md)**  


    Represents a hint for the payment method to be used.

-   **[PaymentTransaction Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymenttransaction/apex-class-richmessaging-paymenttransaction.md#paymenttransaction-class)**  


    Represents a payment transaction.

-   **[PaymentTransactionStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymenttransactionstatus/apex-enum-richmessaging-paymenttransactionstatus.md)**  


    Represents the status of a payment transaction.

-   **[PaymentTransactionType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/paymenttransactiontype/apex-enum-richmessaging-paymenttransactiontype.md)**  


    Represents the type of payment transaction.

-   **[PostalAddress Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/postaladdress/apex-class-richmessaging-postaladdress.md#postaladdress-class)**  


    Represents the postal address.

-   **[ProcessFormHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processformhandler/apex-interface-richmessaging-processformhandler.md#processformhandler-interface)**  


    Apex interface that processes the responses to forms submitted in a messaging session.

-   **[ProcessPaymentHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymenthandler/apex-interface-richmessaging-processpaymenthandler.md#processpaymenthandler-interface)**  


    Interface used to process payment requests.

-   **[ProcessPaymentRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentrequest/apex-class-richmessaging-processpaymentrequest.md#processpaymentrequest-class)**  


    Represents a request to process a payment.

-   **[ProcessPaymentResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentresult/apex-class-richmessaging-processpaymentresult.md#processpaymentresult-class)**  


    Represents the result of a payment processing operation.

-   **[ProcessPaymentResultStatus Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentresultstatus/apex-enum-richmessaging-processpaymentresultstatus.md)**  


    Represents the status of a payment processing result.

-   **[ProcessPaymentStatusHandler Interface](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentstatushandler/apex-interface-richmessaging-processpaymentstatushandler.md#processpaymentstatushandler-interface)**  


    Interface used to process payment status updates.

-   **[ProcessPaymentStatusRequest Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentstatusrequest/apex-class-richmessaging-processpaymentstatusrequest.md#processpaymentstatusrequest-class)**  


    Represents a request to process a payment status update.

-   **[ProcessPaymentStatusResult Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/processpaymentstatusresult/apex-class-richmessaging-processpaymentstatusresult.md#processpaymentstatusresult-class)**  


    Represents the result of processing a payment status update.

-   **[RecurringTiming Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/recurringtiming/apex-class-richmessaging-recurringtiming.md#recurringtiming-class)**  


    Represents a payment that occurs on a regular basis.

-   **[Refund Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/refund/apex-class-richmessaging-refund.md#refund-class)**  


    Represents a refund for a payment transaction.

-   **[ShippingMethod Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/shippingmethod/apex-class-richmessaging-shippingmethod.md#shippingmethod-class)**  


    Represents a shipping method listed in payment requests sent in enhanced Messaging channels.

-   **[TimeSlotOption Class](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/timeslotoption/apex-class-richmessaging-timeslotoption.md#timeslotoption-class)**  


    Represents a complex time slot option type. This class is used to provide time option payloads that can be translated to structured content payloads in rich content messages.

-   **[TimingIntervalUnit Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/timingintervalunit/apex-enum-richmessaging-timingintervalunit.md)**  


    Represents an enumerated type that describes the timing interval.

-   **[TimingType Enum](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-richmessaging/timingtype/apex-enum-richmessaging-timingtype.md)**  


    Represents an enumerated type that describes the type of timing.


