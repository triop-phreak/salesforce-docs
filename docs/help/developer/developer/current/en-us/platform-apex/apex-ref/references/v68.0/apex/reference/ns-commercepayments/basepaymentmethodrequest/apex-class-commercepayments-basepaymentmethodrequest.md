---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 223de9bacf401b413c0f89918c53587a52ad6167510e95bd3aba30ac65857e6a
title: BasePaymentMethodRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/basepaymentmethodrequest/apex-class-commercepayments-basepaymentmethodrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-basepaymentmethodrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 258d8c36fed6f1945e28e579fbc42c50938b0fc8913c605e77393f45bb802d1f
products:
  - Salesforce Platform
---

# BasePaymentMethodRequest Class

Abstract class for storing information about payment methods.

## Namespace

[CommercePayments](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-commercepayments.md)

## Usage

The `BasePaymentMethodRequest` class contains fields common to [`CardPaymentMethodRequest`](https://developer.salesforce.com/docs/platform/apex-ref/references/cardpaymentmethodrequest/apex-class-commercepayments-cardpaymentmethodrequest.md#cardpaymentmethodrequest-class)

.

-   **[BasePaymentMethodRequest Methods](#basepaymentmethodrequest-methods)**  


## BasePaymentMethodRequest Methods

The following are methods for `BasePaymentMethodRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `BasePaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `BasePaymentMethodRequest` by determining the uniqueness of the external object records in a list.

-   **[toString()](#tostring)**  


    Converts a date to a string.


### equals(obj)

Maintains the integrity of lists of type `BasePaymentMethodRequest` by determining the equality of external objects in a list. This method is dynamic and based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**: Type: Object External object whose key is to be validated.

#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `BasePaymentMethodRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### toString()

Converts a date to a string.

#### Signature

`global String toString()`



#### Return Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

