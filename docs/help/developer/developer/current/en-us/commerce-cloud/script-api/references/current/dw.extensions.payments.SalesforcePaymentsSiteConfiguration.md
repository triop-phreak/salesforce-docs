---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d16541dde25cf4f25382f5db2fc640e46464286fcc3f654e2a8835eae4b4291
title: Class SalesforcePaymentsSiteConfiguration
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dd0706a93101b5b556026a68b3a19ef8d0f990e92adf78afed07fd749e36d701
products:
  - B2C Commerce
---

# Class SalesforcePaymentsSiteConfiguration

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.extensions.payments.SalesforcePaymentsSiteConfiguration](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md)



Salesforce Payments representation of a payment site configuration object. See Salesforce Payments
documentation for how to gain access and configure it for use on your sites.




A payment site configuration contains information about the configuration of the site such as
whether the site is activated with Express Checkout, Multi-Step Checkout or both.



## Property Summary

| Property | Description |
| --- | --- |
| [cardCaptureAutomatic](#cardcaptureautomatic): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if the capture method is set to automatic for credit card Payment Intents created for this site, or  false if the capture method is set to manual. |
| [expressCheckoutEnabled](#expresscheckoutenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Express Checkout is enabled for the site. |
| [expressOnCartEnabled](#expressoncartenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Express Checkout is enabled on the Cart page. |
| [expressOnCheckoutEnabled](#expressoncheckoutenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Express Checkout is enabled on the Checkout page. |
| [expressOnMiniCartEnabled](#expressonminicartenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Express Checkout is enabled on the Mini-Cart. |
| [expressOnPdpEnabled](#expressonpdpenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Express Checkout is enabled on the Product Detail Page. |
| [futureUsageOffSession](#futureusageoffsession): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if the payment card credential storage is configured to set up all applicable payments for off  session reuse, or false if the credential storage is configured to set up for on session reuse only the payments  for which the shopper actively confirms use of saved credentials. |
| [multiStepCheckoutEnabled](#multistepcheckoutenabled): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)` | Returns true if Multi-Step Checkout is enabled for the site. |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

| Method | Description |
| --- | --- |
| [isCardCaptureAutomatic](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#iscardcaptureautomatic)() | Returns true if the capture method is set to automatic for credit card Payment Intents created for this site, or  false if the capture method is set to manual. |
| [isExpressCheckoutEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isexpresscheckoutenabled)() | Returns true if Express Checkout is enabled for the site. |
| [isExpressOnCartEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isexpressoncartenabled)() | Returns true if Express Checkout is enabled on the Cart page. |
| [isExpressOnCheckoutEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isexpressoncheckoutenabled)() | Returns true if Express Checkout is enabled on the Checkout page. |
| [isExpressOnMiniCartEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isexpressonminicartenabled)() | Returns true if Express Checkout is enabled on the Mini-Cart. |
| [isExpressOnPdpEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isexpressonpdpenabled)() | Returns true if Express Checkout is enabled on the Product Detail Page. |
| [isFutureUsageOffSession](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#isfutureusageoffsession)() | Returns true if the payment card credential storage is configured to set up all applicable payments for off  session reuse, or false if the credential storage is configured to set up for on session reuse only the payments  for which the shopper actively confirms use of saved credentials. |
| [isMultiStepCheckoutEnabled](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.extensions.payments.SalesforcePaymentsSiteConfiguration.md#ismultistepcheckoutenabled)() | Returns true if Multi-Step Checkout is enabled for the site. |

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Property Details

### cardCaptureAutomatic
- cardCaptureAutomatic: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the capture method is set to automatic for credit card Payment Intents created for this site, or
      false if the capture method is set to manual.



---

### expressCheckoutEnabled
- expressCheckoutEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Express Checkout is enabled for the site.


---

### expressOnCartEnabled
- expressOnCartEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Express Checkout is enabled on the Cart page.


---

### expressOnCheckoutEnabled
- expressOnCheckoutEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Express Checkout is enabled on the Checkout page.


---

### expressOnMiniCartEnabled
- expressOnMiniCartEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Express Checkout is enabled on the Mini-Cart.


---

### expressOnPdpEnabled
- expressOnPdpEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Express Checkout is enabled on the Product Detail Page.


---

### futureUsageOffSession
- futureUsageOffSession: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if the payment card credential storage is configured to set up all applicable payments for off
      session reuse, or false if the credential storage is configured to set up for on session reuse only the payments
      for which the shopper actively confirms use of saved credentials.



---

### multiStepCheckoutEnabled
- multiStepCheckoutEnabled: [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md) `(read-only)`
  - : Returns true if Multi-Step Checkout is enabled for the site.


---

## Method Details

### isCardCaptureAutomatic()
- isCardCaptureAutomatic(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the capture method is set to automatic for credit card Payment Intents created for this site, or
      false if the capture method is set to manual.


    **Returns:**
    - true if the credit card capture method is automatic, or false if it is manual


---

### isExpressCheckoutEnabled()
- isExpressCheckoutEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Express Checkout is enabled for the site.

    **Returns:**
    - true if Express Checkout is enabled for the site, or false if not


---

### isExpressOnCartEnabled()
- isExpressOnCartEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Express Checkout is enabled on the Cart page.

    **Returns:**
    - true if Express Checkout is enabled on Cart, or false if not


---

### isExpressOnCheckoutEnabled()
- isExpressOnCheckoutEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Express Checkout is enabled on the Checkout page.

    **Returns:**
    - true if Express Checkout is enabled on Checkout, or false if not


---

### isExpressOnMiniCartEnabled()
- isExpressOnMiniCartEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Express Checkout is enabled on the Mini-Cart.

    **Returns:**
    - true if Express Checkout is enabled on Mini-Cart, or false if not


---

### isExpressOnPdpEnabled()
- isExpressOnPdpEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Express Checkout is enabled on the Product Detail Page.

    **Returns:**
    - true if Express Checkout is enabled on PDP, or false if not


---

### isFutureUsageOffSession()
- isFutureUsageOffSession(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if the payment card credential storage is configured to set up all applicable payments for off
      session reuse, or false if the credential storage is configured to set up for on session reuse only the payments
      for which the shopper actively confirms use of saved credentials.


    **Returns:**
    - true if the future usage is off session, or false if on session


---

### isMultiStepCheckoutEnabled()
- isMultiStepCheckoutEnabled(): [Boolean](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Boolean.md)
  - : Returns true if Multi-Step Checkout is enabled for the site.

    **Returns:**
    - true if Multi-Step Checkout is enabled for the site, or false if not


---


