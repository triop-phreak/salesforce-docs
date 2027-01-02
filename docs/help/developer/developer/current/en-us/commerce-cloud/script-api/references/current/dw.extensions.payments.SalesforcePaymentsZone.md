---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1dcc066404af6602180e44d1f8b0a13d2a4934e6d42c9dbd6adf7509c188f905
title: Class SalesforcePaymentsZone
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentsZone.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62fa90317362f90fbb8ca3090e673e47d5c3cca8c3adeea1f1b66d16c5db9097
products:
  - B2C Commerce
---

# Class SalesforcePaymentsZone

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentsZone](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md)



Salesforce Payments representation of a payments zone. See Salesforce Payments documentation for how to gain access
and configure payment zones and assign them to sites.




A payments zone contains information about the payment zone for a site and country.



## Property Summary

| Property | Description |
| --- | --- |
| [afterpayClearpayEnabled](#afterpayclearpayenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Afterpay Clearpay presentment is enabled, or `false` if not. |
| [applePayEnabled](#applepayenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Apple Pay presentment is enabled, or `false` if not. |
| [bancontactEnabled](#bancontactenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Bancontact presentment is enabled, or `false` if not. |
| [bancontactMobileEnabled](#bancontactmobileenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Bancontact Mobile presentment is enabled, or `false` if not. |
| [cardEnabled](#cardenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if credit card presentment is enabled, or `false` if not. |
| [epsEnabled](#epsenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if EPS presentment is enabled, or `false` if not. |
| [idealEnabled](#idealenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if iDEAL presentment is enabled, or `false` if not. |
| [klarnaEnabled](#klarnaenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Klarna presentment is enabled, or `false` if not. |
| [klarnaPayInInstallmentsEnabled](#klarnapayininstallmentsenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Klarna Pay in Installments presentment is enabled, or `false` if not. |
| [klarnaPayNowEnabled](#klarnapaynowenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Klarna Pay Now presentment is enabled, or `false` if not. |
| [payPalEnabled](#paypalenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if PayPal multi-step checkout presentment is enabled, or `false` if not. |
| [payPalExpressEnabled](#paypalexpressenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if PayPal express checkout presentment is enabled, or `false` if not. |
| [paymentRequestEnabled](#paymentrequestenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if W3C Payment Request API button presentment is enabled, or `false` if not. |
| [sepaDebitEnabled](#sepadebitenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if SEPA Debit presentment is enabled, or `false` if not. |
| [venmoEnabled](#venmoenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Venmo multi-step checkout presentment is enabled, or `false` if not. |
| [venmoExpressEnabled](#venmoexpressenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns `true` if Venmo express checkout presentment is enabled, or `false` if not. |
| [zoneId](#zoneid): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)` | Returns the id of the payments zone. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [getPaymentMethods](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#getpaymentmethodsstring-money)([String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)) | Returns a collection containing the merchant account payment methods to be presented for this payments zone. |
| [getZoneId](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#getzoneid)() | Returns the id of the payments zone. |
| [isAfterpayClearpayEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isafterpayclearpayenabled)() | Returns `true` if Afterpay Clearpay presentment is enabled, or `false` if not. |
| [isApplePayEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isapplepayenabled)() | Returns `true` if Apple Pay presentment is enabled, or `false` if not. |
| [isBancontactEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isbancontactenabled)() | Returns `true` if Bancontact presentment is enabled, or `false` if not. |
| [isBancontactMobileEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isbancontactmobileenabled)() | Returns `true` if Bancontact Mobile presentment is enabled, or `false` if not. |
| [isCardEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#iscardenabled)() | Returns `true` if credit card presentment is enabled, or `false` if not. |
| [isEpsEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isepsenabled)() | Returns `true` if EPS presentment is enabled, or `false` if not. |
| [isIdealEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isidealenabled)() | Returns `true` if iDEAL presentment is enabled, or `false` if not. |
| [isKlarnaEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isklarnaenabled)() | Returns `true` if Klarna presentment is enabled, or `false` if not. |
| [isKlarnaPayInInstallmentsEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isklarnapayininstallmentsenabled)() | Returns `true` if Klarna Pay in Installments presentment is enabled, or `false` if not. |
| [isKlarnaPayNowEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isklarnapaynowenabled)() | Returns `true` if Klarna Pay Now presentment is enabled, or `false` if not. |
| [isPayPalEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#ispaypalenabled)() | Returns `true` if PayPal multi-step checkout presentment is enabled, or `false` if not. |
| [isPayPalExpressEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#ispaypalexpressenabled)() | Returns `true` if PayPal express checkout presentment is enabled, or `false` if not. |
| [isPaymentRequestEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#ispaymentrequestenabled)() | Returns `true` if W3C Payment Request API button presentment is enabled, or `false` if not. |
| [isSepaDebitEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#issepadebitenabled)() | Returns `true` if SEPA Debit presentment is enabled, or `false` if not. |
| [isVenmoEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isvenmoenabled)() | Returns `true` if Venmo multi-step checkout presentment is enabled, or `false` if not. |
| [isVenmoExpressEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsZone.md#isvenmoexpressenabled)() | Returns `true` if Venmo express checkout presentment is enabled, or `false` if not. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### afterpayClearpayEnabled
- afterpayClearpayEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Afterpay Clearpay presentment is enabled, or `false` if not.


---

### applePayEnabled
- applePayEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Apple Pay presentment is enabled, or `false` if not.


---

### bancontactEnabled
- bancontactEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Bancontact presentment is enabled, or `false` if not. Note: For Adyen
      merchant accounts, this setting refers to the "Bancontact Card" payment method.



---

### bancontactMobileEnabled
- bancontactMobileEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Bancontact Mobile presentment is enabled, or `false` if not. Note: This
      setting is only applicable for Adyen Merchant Accounts



---

### cardEnabled
- cardEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if credit card presentment is enabled, or `false` if not.


---

### epsEnabled
- epsEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if EPS presentment is enabled, or `false` if not.


---

### idealEnabled
- idealEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if iDEAL presentment is enabled, or `false` if not.


---

### klarnaEnabled
- klarnaEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Klarna presentment is enabled, or `false` if not. Note: For Adyen
      merchant accounts, this setting applies to the Klarna Pay Later payment method.



---

### klarnaPayInInstallmentsEnabled
- klarnaPayInInstallmentsEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Klarna Pay in Installments presentment is enabled, or `false` if not.
      Note: This setting is only applicable for Adyen Merchant Accounts.



---

### klarnaPayNowEnabled
- klarnaPayNowEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Klarna Pay Now presentment is enabled, or `false` if not. Note: This
      setting is only applicable for Adyen Merchant Accounts.



---

### payPalEnabled
- payPalEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if PayPal multi-step checkout presentment is enabled, or `false` if not.


---

### payPalExpressEnabled
- payPalExpressEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if PayPal express checkout presentment is enabled, or `false` if not.


---

### paymentRequestEnabled
- paymentRequestEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if W3C Payment Request API button presentment is enabled, or `false` if not.


---

### sepaDebitEnabled
- sepaDebitEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if SEPA Debit presentment is enabled, or `false` if not.


---

### venmoEnabled
- venmoEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Venmo multi-step checkout presentment is enabled, or `false` if not.


---

### venmoExpressEnabled
- venmoExpressEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns `true` if Venmo express checkout presentment is enabled, or `false` if not.


---

### zoneId
- zoneId: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) `(read-only)`
  - : Returns the id of the payments zone.


---

## Method Details

### getPaymentMethods(String, Money)
- getPaymentMethods(countryCode: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md), amount: [Money](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.value.Money.md)): [Collection](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.util.Collection.md)
  - : Returns a collection containing the merchant account payment methods to be presented for this payments zone.

    **Returns:**
    - collection of merchant account payment methods


---

### getZoneId()
- getZoneId(): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md)
  - : Returns the id of the payments zone.

    **Returns:**
    - zone id


---

### isAfterpayClearpayEnabled()
- isAfterpayClearpayEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Afterpay Clearpay presentment is enabled, or `false` if not.

    **Returns:**
    - if Afterpay Clearpay presentment is enabled


---

### isApplePayEnabled()
- isApplePayEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Apple Pay presentment is enabled, or `false` if not.

    **Returns:**
    - if Apple Pay presentment is enabled


---

### isBancontactEnabled()
- isBancontactEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Bancontact presentment is enabled, or `false` if not. Note: For Adyen
      merchant accounts, this setting refers to the "Bancontact Card" payment method.


    **Returns:**
    - if Bancontact presentment is enabled


---

### isBancontactMobileEnabled()
- isBancontactMobileEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Bancontact Mobile presentment is enabled, or `false` if not. Note: This
      setting is only applicable for Adyen Merchant Accounts


    **Returns:**
    - if Bancontact Mobile presentment is enabled


---

### isCardEnabled()
- isCardEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if credit card presentment is enabled, or `false` if not.

    **Returns:**
    - if credit card presentment is enabled


---

### isEpsEnabled()
- isEpsEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if EPS presentment is enabled, or `false` if not.

    **Returns:**
    - if EPS presentment is enabled


---

### isIdealEnabled()
- isIdealEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if iDEAL presentment is enabled, or `false` if not.

    **Returns:**
    - if iDEAL presentment is enabled


---

### isKlarnaEnabled()
- isKlarnaEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Klarna presentment is enabled, or `false` if not. Note: For Adyen
      merchant accounts, this setting applies to the Klarna Pay Later payment method.


    **Returns:**
    - if Klarna presentment is enabled


---

### isKlarnaPayInInstallmentsEnabled()
- isKlarnaPayInInstallmentsEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Klarna Pay in Installments presentment is enabled, or `false` if not.
      Note: This setting is only applicable for Adyen Merchant Accounts.


    **Returns:**
    - if Klarna Pay in Installments presentment is enabled


---

### isKlarnaPayNowEnabled()
- isKlarnaPayNowEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Klarna Pay Now presentment is enabled, or `false` if not. Note: This
      setting is only applicable for Adyen Merchant Accounts.


    **Returns:**
    - if Klarna Pay Now presentment is enabled


---

### isPayPalEnabled()
- isPayPalEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if PayPal multi-step checkout presentment is enabled, or `false` if not.

    **Returns:**
    - if PayPal multi-step checkout presentment is enabled


---

### isPayPalExpressEnabled()
- isPayPalExpressEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if PayPal express checkout presentment is enabled, or `false` if not.

    **Returns:**
    - if PayPal express checkout presentment is enabled


---

### isPaymentRequestEnabled()
- isPaymentRequestEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if W3C Payment Request API button presentment is enabled, or `false` if not.

    **Returns:**
    - if W3C Payment Request API presentment is enabled


---

### isSepaDebitEnabled()
- isSepaDebitEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if SEPA Debit presentment is enabled, or `false` if not.

    **Returns:**
    - if SEPA Debit presentment is enabled


---

### isVenmoEnabled()
- isVenmoEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Venmo multi-step checkout presentment is enabled, or `false` if not.

    **Returns:**
    - if Venmo multi-step checkout presentment is enabled


---

### isVenmoExpressEnabled()
- isVenmoExpressEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns `true` if Venmo express checkout presentment is enabled, or `false` if not.

    **Returns:**
    - if Venmo express checkout presentment is enabled


---


