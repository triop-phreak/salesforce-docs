---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 36a83671a5dbd7b51eb4d0b70cbb3b26f0638c921ed33d444f40e3b762a4c050
title: Class ShopperConsentErrorCodes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/script-api/references/current/dw.customer.consent.ShopperConsentErrorCodes.md
canonical_url: https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.consent.ShopperConsentErrorCodes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25ca82da7a7498361397c84551b4071f375d3e76460bb2418d083ad7695db6fb
products:
  - B2C Commerce
---

# Class ShopperConsentErrorCodes

- [TopLevel.Object](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md)
  - [dw.customer.consent.ShopperConsentErrorCodes](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.consent.ShopperConsentErrorCodes.md)

Error codes for [ShopperConsentException](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/dw.customer.consent.ShopperConsentException.md).


These error codes indicate the reason why a shopper consent operation failed.



## Constant Summary

| Constant                                                                                                                     | Description                                                                         |
| ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| [CONTACT_POINT_VALUE_TOO_LONG](#contact_point_value_too_long): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONTACT_POINT_VALUE_TOO_LONG" | Indicates that the provided contact point value exceeds the maximum allowed length. |
| [CUSTOMER_NOT_AUTHENTICATED](#customer_not_authenticated): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMER_NOT_AUTHENTICATED"       | Indicates that the customer is not authenticated.                                   |
| [FEATURE_DISABLED](#feature_disabled): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FEATURE_DISABLED"                                     | Indicates that the Marketing Consent feature is not enabled.                        |
| [INTERNAL_ERROR](#internal_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INTERNAL_ERROR"                                           | Indicates that an internal error occurred.                                          |
| [INVALID_CHANNEL](#invalid_channel): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CHANNEL"                                        | Indicates that an unrecognized channel value was provided.                          |
| [INVALID_CONSENT_STATUS](#invalid_consent_status): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CONSENT_STATUS"                   | Indicates that an unrecognized consent status value was provided.                   |
| [INVALID_CONTACT_POINT_VALUE](#invalid_contact_point_value): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CONTACT_POINT_VALUE"    | Indicates that the provided contact point value is null, empty, or blank.           |
| [RETRIEVAL_ERROR](#retrieval_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETRIEVAL_ERROR"                                        | Indicates that an error occurred while retrieving consent subscriptions.            |
| [SUBSCRIPTION_ID_TOO_LONG](#subscription_id_too_long): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SUBSCRIPTION_ID_TOO_LONG"             | Indicates that the provided subscription ID exceeds the maximum allowed length.     |
| [UPDATE_ERROR](#update_error): [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UPDATE_ERROR"                                                 | Indicates that an error occurred while updating consent subscriptions.              |

## Constructor Summary

This class does not have a constructor, so you cannot create it directly.
## Method Summary

### Methods inherited from class Object

[assign](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#assignobject-object), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject), [create](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#createobject-object), [defineProperties](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertiesobject-object), [defineProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#definepropertyobject-object-object), [entries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#entriesobject), [freeze](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#freezeobject), [fromEntries](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#fromentriesiterable), [getOwnPropertyDescriptor](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertydescriptorobject-object), [getOwnPropertyNames](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertynamesobject), [getOwnPropertySymbols](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getownpropertysymbolsobject), [getPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#getprototypeofobject), [hasOwnProperty](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#hasownpropertystring), [is](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isobject-object), [isExtensible](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isextensibleobject), [isFrozen](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isfrozenobject), [isPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#isprototypeofobject), [isSealed](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#issealedobject), [keys](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#keysobject), [preventExtensions](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#preventextensionsobject), [propertyIsEnumerable](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#propertyisenumerablestring), [seal](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#sealobject), [setPrototypeOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#setprototypeofobject-object), [toLocaleString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tolocalestring), [toString](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#tostring), [valueOf](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valueof), [values](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.Object.md#valuesobject)
## Constant Details

### CONTACT_POINT_VALUE_TOO_LONG

- CONTACT_POINT_VALUE_TOO_LONG: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CONTACT_POINT_VALUE_TOO_LONG"
  - : Indicates that the provided contact point value exceeds the maximum allowed length.


---

### CUSTOMER_NOT_AUTHENTICATED

- CUSTOMER_NOT_AUTHENTICATED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "CUSTOMER_NOT_AUTHENTICATED"
  - : Indicates that the customer is not authenticated.


---

### FEATURE_DISABLED

- FEATURE_DISABLED: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "FEATURE_DISABLED"
  - : Indicates that the Marketing Consent feature is not enabled.


---

### INTERNAL_ERROR

- INTERNAL_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INTERNAL_ERROR"
  - : Indicates that an internal error occurred.


---

### INVALID_CHANNEL

- INVALID_CHANNEL: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CHANNEL"
  - : Indicates that an unrecognized channel value was provided.


---

### INVALID_CONSENT_STATUS

- INVALID_CONSENT_STATUS: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CONSENT_STATUS"
  - : Indicates that an unrecognized consent status value was provided.


---

### INVALID_CONTACT_POINT_VALUE

- INVALID_CONTACT_POINT_VALUE: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "INVALID_CONTACT_POINT_VALUE"
  - : Indicates that the provided contact point value is null, empty, or blank.


---

### RETRIEVAL_ERROR

- RETRIEVAL_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "RETRIEVAL_ERROR"
  - : Indicates that an error occurred while retrieving consent subscriptions.


---

### SUBSCRIPTION_ID_TOO_LONG

- SUBSCRIPTION_ID_TOO_LONG: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "SUBSCRIPTION_ID_TOO_LONG"
  - : Indicates that the provided subscription ID exceeds the maximum allowed length.


---

### UPDATE_ERROR

- UPDATE_ERROR: [String](https://developer.salesforce.com/docs/commerce/b2c-commerce/references/b2c-script-api/TopLevel.String.md) = "UPDATE_ERROR"
  - : Indicates that an error occurred while updating consent subscriptions.


---


