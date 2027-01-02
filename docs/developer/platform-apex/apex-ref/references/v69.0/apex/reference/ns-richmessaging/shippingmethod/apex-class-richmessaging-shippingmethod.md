---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e46778890a658a5c994a4ddd18439276e78a2191391eadaffc79b76ab1ac3e1a
title: ShippingMethod Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-richmessaging/shippingmethod/apex-class-richmessaging-shippingmethod.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-shippingmethod.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4a2b37e353394daf1384d6aa8985db6c77ab84e228e3a5b647d6e0c799c63e4c
products:
  - Salesforce Platform
---

# ShippingMethod Class

Represents a shipping method listed in payment requests sent in enhanced Messaging channels.

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

## Example


```apex
public with sharing class MessagingShippingMethods {
    
    @InvocableMethod
    public static List<List<RichMessaging.ShippingMethod>> getShippingMethods(){
        Double amount = 0.25;
        List<List<RichMessaging.ShippingMethod>> result = new List<List<RichMessaging.ShippingMethod>>();
        
        List<RichMessaging.ShippingMethod> options = new List<RichMessaging.ShippingMethod>{
            new RichMessaging.ShippingMethod('doordash', amount, '1 hour delivery to your door', 'ddash'),
            new RichMessaging.ShippingMethod('UPS', amount, '2 days delivery', 'UPS')
        };
        result.add(options);
        return result;
    }
    
}

```

-   **[ShippingMethod Constructors](#shippingmethod-constructors)**  

-   **[ShippingMethod Properties](#shippingmethod-properties)**  


## ShippingMethod Constructors

The following are constructors for `ShippingMethod`.

-   **[ShippingMethod(label, amount, detail, identifier)](#shippingmethodlabel-amount-detail-identifier)**  


    Creates a new instance of the `RichMessaging.ShippingMethod` class.

-   **[ShippingMethod()](#shippingmethod)**  


    Creates a new instance of the `RichMessaging.ShippingMethod` class.


### `ShippingMethod(label, amount, detail, identifier)`

Creates a new instance of the `RichMessaging.ShippingMethod` class.

#### Signature

`public ShippingMethod(String label, Double amount, String detail, String identifier)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The label of the shipping method.
-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount of the shipping method.
-   **_detail_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) Details about the shipping method.
-   **_identifier_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The identifier of the shipping method.

### `ShippingMethod()`

Creates a new instance of the `RichMessaging.ShippingMethod` class.

#### Signature

`public ShippingMethod()`



## ShippingMethod Properties

The following are properties for `ShippingMethod`.

-   **[amount](#amount)**  


    The amount of the shipping method.

-   **[amountValue](#amountvalue)**  


    The amount value of the shipping method.

-   **[detail](#detail)**  


    Details about the shipping method.

-   **[detailValue](#detailvalue)**  


    The detail value of the shipping method.

-   **[identifier](#identifier)**  


    The identifier of the shipping method.

-   **[identifierValue](#identifiervalue)**  


    The identifier value of the shipping method.

-   **[label](#label)**  


    The label of the shipping method.

-   **[labelValue](#labelvalue)**  


    The label value of the shipping method.

-   **[shippingMethodType](#shippingmethodtype)**  


    The shipping method type. Read only.


### `amount`

The amount of the shipping method.

#### Signature

`public Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `amountValue`

The amount value of the shipping method.

#### Signature

`public Double amountValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `detail`

Details about the shipping method.

#### Signature

`public String detail {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `detailValue`

The detail value of the shipping method.

#### Signature

`public String detailValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `identifier`

The identifier of the shipping method.

#### Signature

`public String identifier {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `identifierValue`

The identifier value of the shipping method.

#### Signature

`public String identifierValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `label`

The label of the shipping method.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `labelValue`

The label value of the shipping method.

#### Signature

`public String labelValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `shippingMethodType`

The shipping method type. Read only.

#### Signature

`public String shippingMethodType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

