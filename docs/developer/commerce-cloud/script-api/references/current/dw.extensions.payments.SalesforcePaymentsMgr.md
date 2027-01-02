---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3c8306113938b3847d616975f33b239dea9fb3ad5ea94b21654e7f551271c01f
title: Class SalesforcePaymentsMgr
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentsMgr.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 35e04cdb48a255b976514d5e012b05050dbe12bd557a14be56181d9fd85b54c8
products:
  - B2C Commerce
---

# Class SalesforcePaymentsMgr

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentsMgr](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md)

Contains functionality for use with Salesforce Payments. See Salesforce Payments documentation for how to gain access
and configure it for use on your sites.



## Constant Summary

| Constant                                                                                                                                        | Description                                                    |
| ----------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| [CANCELLATION_REASON_ABANDONED](#cancellation_reason_abandoned): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "abandoned"                                     | Cancellation reason indicating customer abandoned payment.     |
| [CANCELLATION_REASON_DUPLICATE](#cancellation_reason_duplicate): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "duplicate"                                     | Cancellation reason indicating payment intent was a duplicate. |
| [CANCELLATION_REASON_FRAUDULENT](#cancellation_reason_fraudulent): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraudulent"                                  | Cancellation reason indicating payment was fraudulent.         |
| [CANCELLATION_REASON_REQUESTED_BY_CUSTOMER](#cancellation_reason_requested_by_customer): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "requested_by_customer" | Cancellation reason indicating customer action or request.     |
| [REFUND_REASON_DUPLICATE](#refund_reason_duplicate): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "duplicate"                                                 | Refund reason indicating payment intent was a duplicate.       |
| [REFUND_REASON_FRAUDULENT](#refund_reason_fraudulent): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraudulent"                                              | Refund reason indicating payment was fraudulent.               |
| [REFUND_REASON_REQUESTED_BY_CUSTOMER](#refund_reason_requested_by_customer): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "requested_by_customer"             | Refund reason indicating customer action or request.           |

## Property Summary

| Property                                                                                                                                                      | Description                                                        |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| [paymentsSiteConfig](#paymentssiteconfig): [SalesforcePaymentsSiteConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md) `(read-only)` | Returns a payments site configuration object for the current site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method                                                                                                                                                                                                                                                                                                                                                                           | Description                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ~~static [attachPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#attachpaymentmethodsalesforcepaymentmethod-customer)([SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md), [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md))~~                                                                                                                         | Attaches the given payment method to the given customer.                                                                                                  |
| static [authorizePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#authorizepaypalordersalesforcepaypalorder)([SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md))                                                                                                                                                                               | Authorizes the given PayPal order.                                                                                                                        |
| static [cancelPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#cancelpaymentintentsalesforcepaymentintent-object)([SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                                      | Cancels the given payment intent.                                                                                                                         |
| static [captureAdyenPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#captureadyenpaymentorderpaymentinstrument-money-object)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                     | Captures funds for the given order payment instrument.                                                                                                    |
| static [capturePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#capturepaypalordersalesforcepaypalorder)([SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md))                                                                                                                                                                                   | Captures funds for the given PayPal order.                                                                                                                |
| static [capturePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#capturepaymentintentsalesforcepaymentintent-money)([SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md))                                                                                                                                       | Captures funds for the given payment intent.                                                                                                              |
| static [confirmPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#confirmpaymentintentorder-salesforcepaymentmethod-object)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                  | <p>  Confirms a new payment intent using the given payment method, and associates it with the given order.                                                |
| static [createAdyenPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#createadyenpaymentintentorder-shipment-string-money-boolean-object-object)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)) | <p>  Creates an Adyen payment intent using the given information, and associates it with the given order.                                                 |
| static [createPayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#createpaypalorderbasket-shipment-string-money-object)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                         | <p>  Creates a PayPal order using the given information, and associates it with the given basket.                                                         |
| static [createPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#createpaymentintentbasket-shipment-string-money-boolean-object)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                             | <p>  Creates a payment intent using the given information, and associates it with the given basket.                                                       |
| ~~static [detachPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#detachpaymentmethodsalesforcepaymentmethod)([SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md))~~                                                                                                                                                                       | Detaches the given payment method from its associated customer.                                                                                           |
| static [getAdyenSavedPaymentMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getadyensavedpaymentmethodscustomer)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md))                                                                                                                                                                                                                   | Returns a collection containing the Adyen payment methods saved to be presented to the given customer for reuse  in checkouts.                            |
| ~~static [getAttachedPaymentMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getattachedpaymentmethodscustomer)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md))~~                                                                                                                                                                                                                   | Returns a collection containing the payment methods attached to the given customer.                                                                       |
| static [getOffSessionPaymentMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getoffsessionpaymentmethodscustomer)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md))                                                                                                                                                                                                                   | Returns a collection containing the payment methods for the given customer set up for future off session reuse.                                           |
| static [getPayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaypalorderbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md))                                                                                                                                                                                                                                                      | Returns the PayPal order for the given basket, or `null` if the given basket has none.                                                                    |
| static [getPayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaypalorderorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                                                                                                                                                                                         | Returns the PayPal order for the given order, or `null` if the given order has none.                                                                      |
| static [getPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaymentdetailsorderpaymentinstrument)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md))                                                                                                                                                                                                | Returns the details to the Salesforce Payments payment associated with the given payment instrument, or  `null` if the given payment instrument has none. |
| static [getPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaymentintentbasket)([Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md))                                                                                                                                                                                                                                                  | Returns the payment intent for the given basket, or `null` if the given basket has none.                                                                  |
| static [getPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaymentintentorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                                                                                                                                                                                     | Returns the payment intent for the given order, or `null` if the given order has none.                                                                    |
| static [getPaymentsSiteConfig](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaymentssiteconfig)()                                                                                                                                                                                                                                                                          | Returns a payments site configuration object for the current site.                                                                                        |
| static [getPaymentsZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getpaymentszonestring)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md))                                                                                                                                                                                                                                                    | Returns a payments zone object for the passed in payments zone ID.                                                                                        |
| static [getSavedPaymentMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getsavedpaymentmethodscustomer)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md))                                                                                                                                                                                                                             | Returns a collection containing the payment methods saved to be presented to the given customer for reuse in  checkouts.                                  |
| static [handleAdyenAdditionalDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#handleadyenadditionaldetailsorder-string-object)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                                                   | <p>  Handles the given additional Adyen payment details and associates the associated payment with the given order, if  applicable.                       |
| static [onCustomerRegistered](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#oncustomerregisteredorder)([Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md))                                                                                                                                                                                                                                             | Handles the account registration of the shopper who placed the given order.                                                                               |
| static [refundAdyenPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refundadyenpaymentorderpaymentinstrument-money-object)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                       | Refunds previously captured funds for the given order payment instrument.                                                                                 |
| static [refundPayPalOrderCapture](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refundpaypalordercapturesalesforcepaypalorder)([SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md))                                                                                                                                                                       | Refunds the capture for the given PayPal order.                                                                                                           |
| static [refundPaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refundpaymentintentsalesforcepaymentintent-money-object)([SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                    | Refunds previously captured funds for the given payment intent.                                                                                           |
| static [removeAdyenSavedPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#removeadyensavedpaymentmethodsalesforceadyensavedpaymentmethod)([SalesforceAdyenSavedPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md))                                                                                                                         | Deletes an Adyen saved payment method.                                                                                                                    |
| static [removeSavedPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#removesavedpaymentmethodsalesforcepaymentmethod)([SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md))                                                                                                                                                                 | Removes the given saved payment method so that it is no longer presented to the given customer for reuse in  checkouts.                                   |
| static [resolvePaymentsZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#resolvepaymentszoneobject)([Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                                                                                                                                            | Resolves and returns the payments zone object for the passed in payments zone properties object.                                                          |
| static [reverseAdyenPayment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#reverseadyenpaymentorderpaymentinstrument-object)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                                                                                                       | Reverses the authorisation for the given order payment instrument.                                                                                        |
| static [savePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#savepaymentmethodcustomer-salesforcepaymentmethod)([Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md), [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md))                                                                                                                                 | Saves the given payment method to be presented to the given customer for reuse in subsequent checkouts.                                                   |
| static [setPaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#setpaymentdetailsorderpaymentinstrument-salesforcepaymentdetails)([OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), [SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md))                                                                                       | Sets the details to the Salesforce Payments payment associated with the given payment instrument.                                                         |
| static [updatePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#updatepaypalordersalesforcepaypalorder-shipment-money-object)([SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md), [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                                                                   | Updates the provided information in the given PayPal order.                                                                                               |
| static [updatePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#updatepaymentintentsalesforcepaymentintent-shipment-money-string-object)([SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md))                    | Updates the provided information in the given payment intent.                                                                                             |
| static [voidPayPalOrderAuthorization](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#voidpaypalorderauthorizationsalesforcepaypalorder)([SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md))                                                                                                                                                               | Voids the authorization for the given PayPal order.                                                                                                       |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CANCELLATION_REASON_ABANDONED

- CANCELLATION_REASON_ABANDONED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "abandoned"
  - : Cancellation reason indicating customer abandoned payment.


---

### CANCELLATION_REASON_DUPLICATE

- CANCELLATION_REASON_DUPLICATE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "duplicate"
  - : Cancellation reason indicating payment intent was a duplicate.


---

### CANCELLATION_REASON_FRAUDULENT

- CANCELLATION_REASON_FRAUDULENT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraudulent"
  - : Cancellation reason indicating payment was fraudulent.


---

### CANCELLATION_REASON_REQUESTED_BY_CUSTOMER

- CANCELLATION_REASON_REQUESTED_BY_CUSTOMER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "requested_by_customer"
  - : Cancellation reason indicating customer action or request.


---

### REFUND_REASON_DUPLICATE

- REFUND_REASON_DUPLICATE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "duplicate"
  - : Refund reason indicating payment intent was a duplicate.


---

### REFUND_REASON_FRAUDULENT

- REFUND_REASON_FRAUDULENT: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "fraudulent"
  - : Refund reason indicating payment was fraudulent.


---

### REFUND_REASON_REQUESTED_BY_CUSTOMER

- REFUND_REASON_REQUESTED_BY_CUSTOMER: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "requested_by_customer"
  - : Refund reason indicating customer action or request.


---

## Property Details

### paymentsSiteConfig
- paymentsSiteConfig: [SalesforcePaymentsSiteConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md) `(read-only)`
  - : Returns a payments site configuration object for the current site.


---

## Method Details

### attachPaymentMethod(SalesforcePaymentMethod, Customer)
- ~~static attachPaymentMethod(paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md), customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): void~~
  - : Attaches the given payment method to the given customer. Use this method to attach a payment method of type
      [SalesforcePaymentMethod.TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card) to a shopper who registers as a customer after placing an order, and
      has affirmatively elected to save their card as part of the registration process. This method will throw an error
      if passed incompatible payment method and/or customer objects.


    **Parameters:**
    - paymentMethod - payment method to attach to customer
    - customer - customer whose payment method to attach

    **Throws:**
    - Exception - if there was an error attaching the payment method to the customer

    **Deprecated:**
**warning:** use [onCustomerRegistered(Order)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#oncustomerregisteredorder) and
            [savePaymentMethod(Customer, SalesforcePaymentMethod)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#savepaymentmethodcustomer-salesforcepaymentmethod)

---

### authorizePayPalOrder(SalesforcePayPalOrder)
- static authorizePayPalOrder(paypalOrder: [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Authorizes the given PayPal order.
      
      
      The PayPal order must be in a status that supports authorization. See the PayPal documentation for more details.


    **Parameters:**
    - paypalOrder - PayPal order to authorize

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the PayPal error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error authorizing the PayPal order


---

### cancelPaymentIntent(SalesforcePaymentIntent, Object)
- static cancelPaymentIntent(paymentIntent: [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), paymentIntentProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Cancels the given payment intent. If a payment authorization has been made for the payment intent, the
      authorization is removed.
      
      
      The payment intent must be in a status that supports cancel. See the Stripe documentation for more details.
      
      
      
      
      The following Payment Intent property is supported:
      
      - `cancellationReason`- optional payment intent cancellation reason  


    **Parameters:**
    - paymentIntent - payment intent to capture
    - paymentIntentProperties - additional properties to pass to the create Payment Intent API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paymentintent'` contains the payment intent, if it is
              available in the Stripe response. Status detail `'error'` contains the Stripe error
              information, if it is available in the response.


    **Throws:**
    - Exception - if there was an error canceling the payment intent

    **See Also:**
    - [CANCELLATION_REASON_ABANDONED](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#cancellation_reason_abandoned)
    - [CANCELLATION_REASON_DUPLICATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#cancellation_reason_duplicate)
    - [CANCELLATION_REASON_FRAUDULENT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#cancellation_reason_fraudulent)
    - [CANCELLATION_REASON_REQUESTED_BY_CUSTOMER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#cancellation_reason_requested_by_customer)


---

### captureAdyenPayment(OrderPaymentInstrument, Money, Object)
- static captureAdyenPayment(orderPaymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), transactionProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Captures funds for the given order payment instrument.
      
      
      The order payment instrument must be in a state that supports capture.
      
      
      
      
      The `amount` must be less than or equal to the amount available to capture.
      
      
      
      
      The following Transaction properties are supported:
      
      - `reference`- optional reference for the transaction, for example order number  


    **Parameters:**
    - orderPaymentInstrument - payment instrument to capture
    - amount - amount to capture
    - transactionProperties - properties to pass to the capture Adyen Payment API

    **Returns:**
    - Status 'OK' or 'ERROR'.

    **Throws:**
    - Exception - if there was an error capturing the payment instrument


---

### capturePayPalOrder(SalesforcePayPalOrder)
- static capturePayPalOrder(paypalOrder: [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Captures funds for the given PayPal order.
      
      
      The PayPal order must be in a status that supports capture. See the PayPal documentation for more details.


    **Parameters:**
    - paypalOrder - PayPal order to capture

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the PayPal error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error capturing the PayPal order


---

### capturePaymentIntent(SalesforcePaymentIntent, Money)
- static capturePaymentIntent(paymentIntent: [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Captures funds for the given payment intent.
      
      
      The payment intent must be in a status that supports capture. See the Stripe documentation for more details.
      
      
      
      
      If `amount` is not specified, the default is the full amount available to capture. If specified, the
      amount must be less than or equal to the amount available to capture.


    **Parameters:**
    - paymentIntent - payment intent to capture
    - amount - optional amount to capture, defaults to amount available to capture

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the Stripe error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error capturing the payment intent


---

### confirmPaymentIntent(Order, SalesforcePaymentMethod, Object)
- static confirmPaymentIntent(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md), paymentIntentProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Confirms a new payment intent using the given payment method, and associates it with the given order.
      
      
      
      
      The order must be prepared to contain products, shipments, and any other necessary data, and must be calculated
      to reflect the correct total amounts. If the order is not for the same [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md) as the given
      payment method, an error is thrown.
      
      
      
      
      The specified payment method must be set up for off session future use or an error is thrown. iDeal and
      Bancontact implement reuse differently than other payment methods, but they can't be reused themselves.
      
      
      
      
      The following Payment Intent properties are supported:
      
      - `statementDescriptor`- optional statement descriptor    - `cardCaptureAutomatic`- optional `true`if the credit card payment should be    automatically captured at the time of the sale, or `false`if the credit card payment should be    captured later    
      
      If `cardCaptureAutomatic`is provided it is used to determine card capture timing, and otherwise the    default card capture timing set for the site is used.    
      
      If `statementDescriptor`is provided it is used as the complete description that appears on your    customers' statements for the payment, and if not a default statement descriptor is used. If a default statement    descriptor is set for the site it is used as the default, and otherwise the default statement descriptor for the    account will apply.    


    **Parameters:**
    - order - order to pay using Salesforce Payments
    - paymentMethod - payment method to use to pay
    - paymentIntentProperties - additional properties to pass to the create Payment Intent API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paymentintent'` contains the payment intent, if it is
              available in the Stripe response. Status detail `'error'` contains the Stripe error
              information, if it is available in the response.


    **Throws:**
    - Exception - if the parameter validation failed or there's an error confirming the payment intent


---

### createAdyenPaymentIntent(Order, Shipment, String, Money, Boolean, Object, Object)
- static createAdyenPaymentIntent(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), customerRequired: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), paymentData: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md), paymentIntentProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Creates an Adyen payment intent using the given information, and associates it with the given order.
      
      
      
      
      The following Payment Intent properties are supported:
      
      - `type`- required payment method type, such as [SalesforcePaymentMethod.TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card)  - `cardCaptureAutomatic`- optional `true`if the credit card payment should be    automatically captured at the time of the sale, or `false`if the credit card payment should be    captured later        - `storePaymentMethod`- optional `true`if the payment method should be stored for      future usage, or `false`if not            - `lineItems`- optional Adyen line items. When this property is present, these items are sent.        When it is omitted, payment methods that use caller line items do not send the line items on        `paymentData`. Other methods keep the line items on `paymentData`.                - `shopperFirstName`- optional first name for Scalapay, Atome, and PayPo                    - `shopperLastName`- optional last name for Scalapay, Atome, and PayPo            
      
      If `cardCaptureAutomatic`is provided it is used to determine card capture timing, and otherwise the            default card capture timing set for the site is used.            


    **Parameters:**
    - order - order to checkout and pay using Salesforce Payments
    - shipment - shipment to use for shipping information in the payment intent
    - zoneId - id of the payment zone
    - amount - payment amount
    - customerRequired - `true` if an Adyen shopper reference must be associated with the transaction             and needs to be created if it does not already exist for the given ecom customer or `false`             a shopper reference does not have to be associated with the transaction. A customer is required if             storing a payment method for future usage or using an existing stored payment method.
    - paymentData - Adyen specific payment data passed directly from the client as-is
    - paymentIntentProperties - properties to pass to the create Payment Intent API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paymentintent'` contains the payment intent, if it is
              available in the Adyen response. Status detail `'error'` contains the Adyen error information,
              if it is available in the response.



---

### createPayPalOrder(Basket, Shipment, String, Money, Object)
- static createPayPalOrder(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), paypalOrderProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Creates a PayPal order using the given information, and associates it with the given basket.
      
      
      
      
      The following PayPal order properties are supported:
      
      - `fundingSource`- required funding source, such as [SalesforcePayPalOrder.TYPE_PAYPAL](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#type_paypal)  - `intent`- optional order capture timing intent, such as    [SalesforcePayPalOrder.INTENT_AUTHORIZE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#intent_authorize)or [SalesforcePayPalOrder.INTENT_CAPTURE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#intent_capture)    - `shippingPreference`- optional shipping preference, such as `"GET_FROM_FILE"`      - `userAction`- optional user action, such as `"PAY_NOW"`
      
      If `intent`is provided it is used to determine manual or automatic capture, and otherwise the default        card capture timing set for the site is used.        


    **Parameters:**
    - basket - basket to checkout and pay using Salesforce Payments
    - shipment - shipment to use for shipping information in the payment intent
    - zoneId - id of the payment zone
    - amount - payment amount
    - paypalOrderProperties - properties to pass to the create PayPal order API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paypalorder'` contains the PayPal order, if it is
              available in the PayPal response. Status detail `'error'` contains the PayPal error
              information, if it is available in the response.



---

### createPaymentIntent(Basket, Shipment, String, Money, Boolean, Object)
- static createPaymentIntent(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md), shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), stripeCustomerRequired: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md), paymentIntentProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Creates a payment intent using the given information, and associates it with the given basket.
      
      
      
      
      The following Payment Intent properties are supported:
      
      - `type`- required payment method type, such as [SalesforcePaymentMethod.TYPE_CARD](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#type_card)  - `statementDescriptor`- optional statement descriptor        - `cardCaptureAutomatic`- optional `true`if the credit card payment should be      automatically captured at the time of the sale, or `false`if the credit card payment should be      captured later            - `setupFutureUsage`- optional future usage setup value, such as        [SalesforcePaymentIntent.SETUP_FUTURE_USAGE_ON_SESSION](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md#setup_future_usage_on_session)
      
      The `stripeCustomerRequired`must be set to `true`if the payment will be set up for future        usage, whether on session or off session. If `true`then if a Stripe Customer is associated with the        shopper then it will be used, and otherwise a new Stripe Customer will be created. The new Stripe Customer will        be associated with the shopper if logged into a registered customer account for the site.        
      
      If `cardCaptureAutomatic`is provided it is used to determine card capture timing, and otherwise the        default card capture timing set for the site is used.        
      
      If `statementDescriptor`is provided it is used as the complete description that appears on your        customers' statements for the payment, and if not a default statement descriptor is used. If a default statement        descriptor is set for the site it is used as the default, and otherwise the default statement descriptor for the        account will apply.        
      
      If `setupFutureUsage`is provided it will be used to prepare the payment to be set up for future usage        at confirmation time. When set, this future usage setup value must match the value used at confirmation time.        


    **Parameters:**
    - basket - basket to checkout and pay using Salesforce Payments
    - shipment - shipment to use for shipping information in the payment intent
    - zoneId - id of the payment zone
    - amount - payment amount
    - stripeCustomerRequired - `true` if a Stripe Customer must be associated with the payment intent,             and would be created if it doesn't already exist, or `false` if a Stripe Customer does not             have to be associated with the payment intent
    - paymentIntentProperties - properties to pass to the create Payment Intent API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paymentintent'` contains the payment intent, if it is
              available in the Stripe response. Status detail `'error'` contains the Stripe error
              information, if it is available in the response.



---

### detachPaymentMethod(SalesforcePaymentMethod)
- ~~static detachPaymentMethod(paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md)): void~~
  - : Detaches the given payment method from its associated customer. Once detached the payment method remains
      associated with payment intents in the payment account, but is no longer saved for use by the customer in future
      orders.


    **Parameters:**
    - paymentMethod - payment method to detach from customer

    **Throws:**
    - Exception - if there was an error detaching the payment method from its customer

    **Deprecated:**
**warning:** use [removeSavedPaymentMethod(SalesforcePaymentMethod)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#removesavedpaymentmethodsalesforcepaymentmethod)

---

### getAdyenSavedPaymentMethods(Customer)
- static getAdyenSavedPaymentMethods(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing the Adyen payment methods saved to be presented to the given customer for reuse
      in checkouts. The collection will be empty if there are no payment methods saved for the customer, or there was
      an error retrieving the saved payment methods.


    **Parameters:**
    - customer - customer whose saved payment methods to get

    **Returns:**
    - collection of saved payment methods

    **Throws:**
    - Exception - if the given customer is `null` or `undefined`, or there is configuration              missing that is required to retrieve the saved payment methods


---

### getAttachedPaymentMethods(Customer)
- ~~static getAttachedPaymentMethods(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)~~
  - : Returns a collection containing the payment methods attached to the given customer. The collection will be empty
      if there are no payment methods attached to the customer, or there was an error retrieving the attached payment
      methods.


    **Parameters:**
    - customer - customer whose payment methods to get

    **Returns:**
    - collection of attached payment methods

    **Throws:**
    - Exception - if the given customer is `null` or `undefined`

    **Deprecated:**
**warning:** use [getSavedPaymentMethods(Customer)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#getsavedpaymentmethodscustomer)

---

### getOffSessionPaymentMethods(Customer)
- static getOffSessionPaymentMethods(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing the payment methods for the given customer set up for future off session reuse.
      The collection will be empty if there are no off session payment methods for the customer, or there was an error
      retrieving the off session payment methods.


    **Parameters:**
    - customer - customer whose off session payment methods to get

    **Returns:**
    - collection of off session payment methods

    **Throws:**
    - Exception - if the given customer is `null` or `undefined`, or there is an error              getting the off session payment methods


---

### getPayPalOrder(Basket)
- static getPayPalOrder(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)
  - : Returns the PayPal order for the given basket, or `null` if the given basket has none.

    **Parameters:**
    - basket - basket to checkout and pay using Salesforce Payments

    **Returns:**
    - The PayPal order

    **Throws:**
    - Exception - if there was an error retrieving the PayPal order for the basket


---

### getPayPalOrder(Order)
- static getPayPalOrder(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)
  - : Returns the PayPal order for the given order, or `null` if the given order has none.

    **Parameters:**
    - order - order paid using Salesforce Payments

    **Returns:**
    - The PayPal order

    **Throws:**
    - Exception - if there was an error retrieving the PayPal order for the order


---

### getPaymentDetails(OrderPaymentInstrument)
- static getPaymentDetails(paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md)): [SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)
  - : Returns the details to the Salesforce Payments payment associated with the given payment instrument, or
      `null` if the given payment instrument has none.


    **Parameters:**
    - paymentInstrument - payment instrument

    **Returns:**
    - The payment details

    **Throws:**
    - Exception - if paymentInstrument is null


---

### getPaymentIntent(Basket)
- static getPaymentIntent(basket: [Basket](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Basket.md)): [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md)
  - : Returns the payment intent for the given basket, or `null` if the given basket has none.

    **Parameters:**
    - basket - basket to checkout and pay using Salesforce Payments

    **Returns:**
    - The payment intent

    **Throws:**
    - Exception - if there was an error retrieving the payment intent for the basket


---

### getPaymentIntent(Order)
- static getPaymentIntent(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md)
  - : Returns the payment intent for the given order, or `null` if the given order has none.

    **Parameters:**
    - order - order paid using Salesforce Payments

    **Returns:**
    - The payment intent

    **Throws:**
    - Exception - if there was an error retrieving the payment intent for the order


---

### getPaymentsSiteConfig()
- static getPaymentsSiteConfig(): [SalesforcePaymentsSiteConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md)
  - : Returns a payments site configuration object for the current site.

    **Returns:**
    - a payments site configuration or null if no payments site configuration found

    **Throws:**
    - Exception - if there is no current site


---

### getPaymentsZone(String)
- static getPaymentsZone(zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)): [SalesforcePaymentsZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md)
  - : Returns a payments zone object for the passed in payments zone ID.

    **Parameters:**
    - zoneId - ID of the payments zone to retrieve and use to checkout and pay using Salesforce Payments

    **Returns:**
    - a payments zone or null if no payments zone with the given ID exists


---

### getSavedPaymentMethods(Customer)
- static getSavedPaymentMethods(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing the payment methods saved to be presented to the given customer for reuse in
      checkouts. The collection will be empty if there are no payment methods saved for the customer, or there was an
      error retrieving the saved payment methods.


    **Parameters:**
    - customer - customer whose saved payment methods to get

    **Returns:**
    - collection of saved payment methods

    **Throws:**
    - Exception - if the given customer is `null` or `undefined`, or there is configuration              missing that is required to retrieve the saved payment methods


---

### handleAdyenAdditionalDetails(Order, String, Object)
- static handleAdyenAdditionalDetails(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md), zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), data: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : 
      
      Handles the given additional Adyen payment details and associates the associated payment with the given order, if
      applicable.
      
      
      
      
      Pass the state data from the Adyen `onAdditionalDetails` event as-is, without any encoding or other
      changes to the data or its structure. See the Adyen documentation for more information.


    **Parameters:**
    - order - order to checkout and pay using Salesforce Payments
    - zoneId - id of the payment zone
    - data - additional details state data

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'adyenpayment'` contains the payment details, if it is
              available in the Adyen response and the response resultCode is 'Authorised'. Status detail
              `'error'` contains the Adyen error information, if it is available in the response.



---

### onCustomerRegistered(Order)
- static onCustomerRegistered(order: [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md)): void
  - : Handles the account registration of the shopper who placed the given order. Use this method to ensure the
      registered customer profile is associated with the order in Salesforce Payments.


    **Parameters:**
    - order - order paid using Salesforce Payments

    **Throws:**
    - Exception - if there was an error attaching the payment method to the customer


---

### refundAdyenPayment(OrderPaymentInstrument, Money, Object)
- static refundAdyenPayment(orderPaymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), transactionProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Refunds previously captured funds for the given order payment instrument.
      
      
      The order payment instrument must be in a state that supports refund.
      
      
      
      
      The `amount` must be less than or equal to the amount available to refund.
      
      
      
      
      The following Transaction properties are supported:
      
      - `reference`- optional reference for the transaction, for example order number  


    **Parameters:**
    - orderPaymentInstrument - payment instrument to refund
    - amount - amount to refund
    - transactionProperties - properties to pass to the refund Adyen Payment API

    **Returns:**
    - Status 'OK' or 'ERROR'.

    **Throws:**
    - Exception - if there was an error refunding the payment instrument


---

### refundPayPalOrderCapture(SalesforcePayPalOrder)
- static refundPayPalOrderCapture(paypalOrder: [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Refunds the capture for the given PayPal order.
      
      
      The PayPal order must have a capture in a status that supports refund. See the PayPal documentation for more
      details.


    **Parameters:**
    - paypalOrder - PayPal order whose capture to refund

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the PayPal error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error refunding the capture for the PayPal order


---

### refundPaymentIntent(SalesforcePaymentIntent, Money, Object)
- static refundPaymentIntent(paymentIntent: [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), refundProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Refunds previously captured funds for the given payment intent.
      
      
      The payment intent must be in a state that supports refund. This includes its status as well as any previous
      refunds. See the Stripe documentation for more details.
      
      
      
      
      The following Payment Intent property is supported:
      
      - `reason`- optional payment intent refund reason  
      
      If `amount`is not specified, the default is the full amount available to refund. If specified, the  amount must be less than or equal to the amount available to refund.  


    **Parameters:**
    - paymentIntent - payment intent to refund
    - amount - optional amount to refund, defaults to amount previously captured
    - refundProperties - additional properties to pass to the refund API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the Stripe error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error refunding the payment intent

    **See Also:**
    - [REFUND_REASON_DUPLICATE](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refund_reason_duplicate)
    - [REFUND_REASON_FRAUDULENT](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refund_reason_fraudulent)
    - [REFUND_REASON_REQUESTED_BY_CUSTOMER](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsMgr.md#refund_reason_requested_by_customer)


---

### removeAdyenSavedPaymentMethod(SalesforceAdyenSavedPaymentMethod)
- static removeAdyenSavedPaymentMethod(savedPaymentMethod: [SalesforceAdyenSavedPaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforceAdyenSavedPaymentMethod.md)): void
  - : Deletes an Adyen saved payment method.

    **Parameters:**
    - savedPaymentMethod - the saved payment method to delete

    **Throws:**
    - Exception - if the saved payment method is `null` or `undefined`, or there is              configuration missing that is required to delete the saved payment method


---

### removeSavedPaymentMethod(SalesforcePaymentMethod)
- static removeSavedPaymentMethod(paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md)): void
  - : Removes the given saved payment method so that it is no longer presented to the given customer for reuse in
      checkouts. The payment method remains in the payment account, but is no longer saved for use by the customer.


    **Parameters:**
    - paymentMethod - payment method to detach from customer

    **Throws:**
    - Exception - if there was an error removing the saved payment method from its customer


---

### resolvePaymentsZone(Object)
- static resolvePaymentsZone(paymentsZoneProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [SalesforcePaymentsZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md)
  - : Resolves and returns the payments zone object for the passed in payments zone properties object. If an empty
      object is provided, the default payments zone will be returned if it exists.
      
      
      The following payments zone properties are supported:
      
      - `countryCode`- optional country code of the shopper, or `null`if not known
      - `currency`- optional basket currency, or `null`if not known


    **Parameters:**
    - paymentsZoneProperties - properties to use to retrieve the payments zone for to use to checkout and pay             using Salesforce Payments

    **Returns:**
    - a payments zone

    **Throws:**
    - Exception - if no default payments zone exists


---

### reverseAdyenPayment(OrderPaymentInstrument, Object)
- static reverseAdyenPayment(orderPaymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), transactionProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Reverses the authorisation for the given order payment instrument.
      
      
      The order payment instrument must be in a state that supports reversal.
      
      
      
      
      The following Transaction properties are supported:
      
      - `reference`- optional reference for the transaction, for example order number  


    **Parameters:**
    - orderPaymentInstrument - payment instrument to reverse
    - transactionProperties - properties to pass to the reverse Adyen Payment API

    **Returns:**
    - Status 'OK' or 'ERROR'.

    **Throws:**
    - Exception - if there was an error reversing the payment instrument


---

### savePaymentMethod(Customer, SalesforcePaymentMethod)
- static savePaymentMethod(customer: [Customer](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.Customer.md), paymentMethod: [SalesforcePaymentMethod](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md)): void
  - : Saves the given payment method to be presented to the given customer for reuse in subsequent checkouts. This
      method will throw an error if passed incompatible payment method and/or customer objects.


    **Parameters:**
    - customer - customer for which to save the payment method
    - paymentMethod - payment method to save for the customer

    **Throws:**
    - Exception - if there was an error saving the payment method for the customer


---

### setPaymentDetails(OrderPaymentInstrument, SalesforcePaymentDetails)
- static setPaymentDetails(paymentInstrument: [OrderPaymentInstrument](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.OrderPaymentInstrument.md), paymentDetails: [SalesforcePaymentDetails](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentDetails.md)): void
  - : Sets the details to the Salesforce Payments payment associated with the given payment instrument.

    **Parameters:**
    - paymentInstrument - payment instrument
    - paymentDetails - payment details

    **Throws:**
    - Exception - if either paymentInstrument or paymentDetails is null

    **See Also:**
    - [SalesforcePaymentMethod.getPaymentDetails(OrderPaymentInstrument)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentMethod.md#getpaymentdetailsorderpaymentinstrument)
    - [SalesforcePayPalOrder.getPaymentDetails(OrderPaymentInstrument)](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md#getpaymentdetailsorderpaymentinstrument)


---

### updatePayPalOrder(SalesforcePayPalOrder, Shipment, Money, Object)
- static updatePayPalOrder(paypalOrder: [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md), shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), paypalOrderProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Updates the provided information in the given PayPal order.
      
      
      The PayPal order must be in a status that supports update. See the PayPal documentation for more details.
      
      
      
      
      The optional `paypalOrderProperties` may contain the following properties.
      
      
      
      - `shippingOptions`- optional array of [SalesforcePayPalOrderShippingOption](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrderShippingOption.md)objects to  present to the buyer in the PayPal checkout.  
      The following example shows how to set the amount and shipping options.  
      
        ```
          var SalesforcePayPalOrderShippingOption = require('dw/extensions/payments/SalesforcePayPalOrderShippingOption');   SalesforcePaymentsMgr.updatePayPalOrder(paypalOrder, shipment, amount, {       shippingOptions: [           new SalesforcePayPalOrderShippingOption('ground', 'Ground', new Money(5.99, 'USD'), true),           new SalesforcePayPalOrderShippingOption('express', 'Express', new Money(12.99, 'USD'), false)       ]   });
        ```


    **Parameters:**
    - paypalOrder - PayPal order to update
    - shipment - optional shipment to use to update shipping address information in the PayPal order
    - amount - new payment amount
    - paypalOrderProperties - optional properties to pass to the update PayPal order API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the PayPal error information, if it
              is available in the response.


    **Throws:**
    - Exception - if the parameter validation failed or there was an error updating the PayPal order


---

### updatePaymentIntent(SalesforcePaymentIntent, Shipment, Money, String, Object)
- static updatePaymentIntent(paymentIntent: [SalesforcePaymentIntent](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentIntent.md), shipment: [Shipment](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Shipment.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md), orderNo: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), paymentIntentProperties: [Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Updates the provided information in the given payment intent.
      
      
      The payment intent must be in a status that supports update. See the Stripe documentation for more details.
      
      
      
      
      The following Payment Intent properties are supported:
      
      - `statementDescriptor`- optional statement descriptor    - `cardCaptureAutomatic`- optional `true`if the credit card payment should be    automatically captured at the time of the sale, or `false`if the credit card payment should be    captured later    
      
      If `cardCaptureAutomatic`is provided it is used to determine card capture timing, and otherwise the    default card capture timing set for the site is used.    
      
      If `statementDescriptor`is provided it is used as the complete description that appears on your    customers' statements for the payment, and if not a default statement descriptor is used. If a default statement    descriptor is set for the site it is used as the default, and otherwise the default statement descriptor for the    account will apply.    


    **Parameters:**
    - paymentIntent - payment intent to update
    - shipment - optional shipment to use to update shipping information in the payment intent
    - amount - optional new payment amount
    - orderNo - optional order no of [Order](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.order.Order.md) to associate with the payment intent in metadata
    - paymentIntentProperties - optional additional properties to pass to the update Payment Intent API

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'paymentintent'` contains the payment intent, if it is
              available in the Stripe response. Status detail `'error'` contains the Stripe error
              information, if it is available in the response.


    **Throws:**
    - Exception - if the parameter validation failed or there's an error updating the payment intent


---

### voidPayPalOrderAuthorization(SalesforcePayPalOrder)
- static voidPayPalOrderAuthorization(paypalOrder: [SalesforcePayPalOrder](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePayPalOrder.md)): [Status](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.system.Status.md)
  - : Voids the authorization for the given PayPal order.
      
      
      The PayPal order must have an authorization in a status that supports voiding. See the PayPal documentation for
      more details.


    **Parameters:**
    - paypalOrder - PayPal order whose authorization to void

    **Returns:**
    - Status 'OK' or 'ERROR'. Status detail `'error'` contains the PayPal error information, if it
              is available in the response.


    **Throws:**
    - Exception - if there was an error voiding the authorization for the PayPal order


---


