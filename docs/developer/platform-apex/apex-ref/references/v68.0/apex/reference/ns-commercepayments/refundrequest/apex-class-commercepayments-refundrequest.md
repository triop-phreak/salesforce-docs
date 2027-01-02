---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b2e7ca6ab8e8f31039d2bc03dffd91ae8c7bd2e776bbc8dc1d1f70f824b2c4e9
title: RefundRequest Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-commercepayments/refundrequest/apex-class-commercepayments-refundrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-commercepayments-refundrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7c841c813e57ccfb73215b696978a33028cdf965822b24f7cc7a90ed202672a6
products:
  - Salesforce Platform
---

# RefundRequest Class

Sends data related to a refund to the payment gateway adapter.

## Namespace

[CommercePayments](#refundrequest-class)

## Usage

The constructor of this class takes no arguments. For example:

`CommercePayments.RefundRequest rrq = new CommercePayments.RefundRequest();`

## Example


```apex
commercepayments.ReferencedRefundRequest refundRequest = new commercepayments.ReferencedRefundRequest(80, pmt.id);
```

-   **[RefundRequest Methods](#refundrequest-methods)**  


## RefundRequest Methods

The following are methods for `RefundRequest`.

-   **[equals(obj)](#equalsobj)**  


    Maintains the integrity of lists of type `RefundRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

-   **[hashCode()](#hashcode)**  


    Maintains the integrity of lists of type `RefundRequest` by determining the uniqueness of the external object records in a list.


### equals(obj)

Maintains the integrity of lists of type `RefundRequest` by determining the equality of external objects in a list. This method is dynamic and is based on the equals method in Java.

#### Signature

`global Boolean equals(Object obj)`



#### Parameters

-   **_obj_**:

    Type: Object


#### Return Value

Type: [Boolean](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/boolean/apex-methods-system-boolean.md#boolean-class)

### hashCode()

Maintains the integrity of lists of type `RefundRequest` by determining the uniqueness of the external object records in a list.

#### Signature

`global Integer hashCode()`



#### Return Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

