---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc87a6902c1090947eddc27961ab44a9124a55274008e55582895509c2cb01c4
title: PaymentLineItem Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-richmessaging/paymentlineitem/apex-class-richmessaging-paymentlineitem.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-richmessaging-paymentlineitem.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d202f133a3bd0c19a8365ad88e2519ef1e7b4e0200b78eb3a5b983dc0837492
products:
  - Salesforce Platform
---

# PaymentLineItem Class

Represents a payment line item in payment requests sent in enhanced Messaging channels. 

## Namespace

[RichMessaging](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-richmessaging.md)

## Example


```apex
public with sharing class MessagingPaymentLineItems {
    
    @InvocableMethod
    public static List<List<RichMessaging.PaymentLineItem>> getLineItems() {
        Double amount = 0.25;
        List<List<RichMessaging.PaymentLineItem>> result = new List<List<RichMessaging.PaymentLineItem>>();
        RichMessaging.PaymentLineItem pizza = new RichMessaging.PaymentLineItem('pizza', amount);
        RichMessaging.PaymentLineItem pasta = new RichMessaging.PaymentLineItem('pasta', amount);
        pizza.statusValue = RichMessaging.PaymentItemStatus.FinalCost;
        pasta.statusValue = RichMessaging.PaymentItemStatus.FinalCost;
        
        List<RichMessaging.PaymentLineItem> options = new List<RichMessaging.PaymentLineItem>{
            pizza, pasta
        };
        result.add(options);
        return result;
    }
    
}

```

-   **[PaymentLineItem Constructors](#paymentlineitem-constructors)**  

-   **[PaymentLineItem Properties](#paymentlineitem-properties)**  

-   **[PaymentLineItem Methods](#paymentlineitem-methods)**  


## PaymentLineItem Constructors

The following are constructors for `PaymentLineItem`.

-   **[PaymentLineItem(label, amount, timing)](#paymentlineitemlabel-amount-timing)**  


    Creates a new instance of the `RichMessaging.PaymentLineItem` class.

-   **[PaymentLineItem(label, amount)](#paymentlineitemlabel-amount)**  


    Creates a new instance of the `RichMessaging.PaymentLineItem` class.

-   **[PaymentLineItem()](#paymentlineitem)**  


    Creates a new instance of the `RichMessaging.PaymentLineItem` class.


### `PaymentLineItem(label, amount, timing)`

Creates a new instance of the `RichMessaging.PaymentLineItem` class.

#### Signature

`public PaymentLineItem(String label, Double amount, RichMessaging.AbstractTiming timing)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The label of the payment line item.
-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount of the payment line item.
-   **_timing_**: Type: [RichMessaging.AbstractTiming](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttiming/apex-class-richmessaging-abstracttiming.md#abstracttiming-class) The timing of the payment line item.

### `PaymentLineItem(label, amount)`

Creates a new instance of the `RichMessaging.PaymentLineItem` class.

#### Signature

`public PaymentLineItem(String label, Double amount)`



#### Parameters

-   **_label_**: Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class) The label of the payment line item.
-   **_amount_**: Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class) The amount of the payment line item.

### `PaymentLineItem()`

Creates a new instance of the `RichMessaging.PaymentLineItem` class.

#### Signature

`public PaymentLineItem()`



## PaymentLineItem Properties

The following are properties for `PaymentLineItem`.

-   **[amount](#amount)**  


    The amount of the payment line item.

-   **[amountValue](#amountvalue)**  


    The amount value of the payment line item.

-   **[automaticReloadPaymentThresholdAmount](#automaticreloadpaymentthresholdamount)**  


    The automatic reload payment threshold amount of the payment line item.

-   **[automaticReloadPaymentThresholdAmountValue](#automaticreloadpaymentthresholdamountvalue)**  


    The automatic reload payment threshold amount value of the payment line item.

-   **[commerce](#commerce)**  


    The commerce attributes of the payment line item.

-   **[commerceValue](#commercevalue)**  


    The commerce attributes variable for the payment line item.

-   **[discount](#discount)**  


    The discount applied to the payment line item.

-   **[discountValue](#discountvalue)**  


    The discount variable for the payment line item.

-   **[label](#label)**  


    The label of the payment line item.

-   **[labelValue](#labelvalue)**  


    The label value of the payment line item.

-   **[lineItemType](#lineitemtype)**  


    The line item type of the payment line item. Read-only variable.

-   **[quantity](#quantity)**  


    The quantity of the payment line item.

-   **[quantityValue](#quantityvalue)**  


    The quantity variable for the payment line item.

-   **[saleAmount](#saleamount)**  


    The sale amount of the payment line item.

-   **[saleAmountValue](#saleamountvalue)**  


    The sale amount variable for the payment line item.

-   **[status](#status)**  


    The status of the payment line item.

-   **[statusValue](#statusvalue)**  


    The status value of the payment line item.

-   **[timing](#timing)**  


    The timing of the payment line item.

-   **[timingValue](#timingvalue)**  


    The timing value of the payment line item.


### `amount`

The amount of the payment line item.

#### Signature

`public Double amount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `amountValue`

The amount value of the payment line item.

#### Signature

`public Double amountValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `automaticReloadPaymentThresholdAmount`

The automatic reload payment threshold amount of the payment line item.

#### Signature

`public Double automaticReloadPaymentThresholdAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `automaticReloadPaymentThresholdAmountValue`

The automatic reload payment threshold amount value of the payment line item.

#### Signature

`public Double automaticReloadPaymentThresholdAmountValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `commerce`

The commerce attributes of the payment line item.

#### Signature

`public RichMessaging.OrderItemCommerceAttributes commerce {get; set;}`



#### Property Value

Type: [RichMessaging.OrderItemCommerceAttributes](https://developer.salesforce.com/docs/platform/apex-ref/references/orderitemcommerceattributes/apex-class-richmessaging-orderitemcommerceattributes.md#orderitemcommerceattributes-class)

### `commerceValue`

The commerce attributes variable for the payment line item.

#### Signature

`public RichMessaging.OrderItemCommerceAttributes commerceValue {get; set;}`



#### Property Value

Type: [RichMessaging.OrderItemCommerceAttributes](https://developer.salesforce.com/docs/platform/apex-ref/references/orderitemcommerceattributes/apex-class-richmessaging-orderitemcommerceattributes.md#orderitemcommerceattributes-class)

### `discount`

The discount applied to the payment line item.

#### Signature

`public RichMessaging.Discount discount {get; set;}`



#### Property Value

Type: RichMessaging.Discount

### `discountValue`

The discount variable for the payment line item.

#### Signature

`public RichMessaging.Discount discountValue {get; set;}`



#### Property Value

Type: RichMessaging.Discount

### `label`

The label of the payment line item.

#### Signature

`public String label {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `labelValue`

The label value of the payment line item.

#### Signature

`public String labelValue {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `lineItemType`

The line item type of the payment line item. Read-only variable.

#### Signature

`public String lineItemType {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `quantity`

The quantity of the payment line item.

#### Signature

`public Integer quantity {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `quantityValue`

The quantity variable for the payment line item.

#### Signature

`public Integer quantityValue {get; set;}`



#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/integer/apex-methods-system-integer.md#integer-class)

### `saleAmount`

The sale amount of the payment line item.

#### Signature

`public Double saleAmount {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `saleAmountValue`

The sale amount variable for the payment line item.

#### Signature

`public Double saleAmountValue {get; set;}`



#### Property Value

Type: [Double](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/double/apex-methods-system-double.md#double-class)

### `status`

The status of the payment line item.

#### Signature

`public String status {get; set;}`



#### Property Value

Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

### `statusValue`

The status value of the payment line item.

#### Signature

`public RichMessaging.PaymentItemStatus statusValue {get; set;}`



#### Property Value

Type: [RichMessaging.PaymentItemStatus](https://developer.salesforce.com/docs/platform/apex-ref/references/paymentitemstatus/apex-enum-richmessaging-paymentitemstatus.md)

### `timing`

The timing of the payment line item.

#### Signature

`public RichMessaging.AbstractTiming timing {get; set;}`



#### Property Value

Type: [RichMessaging.AbstractTiming](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttiming/apex-class-richmessaging-abstracttiming.md#abstracttiming-class)

### `timingValue`

The timing value of the payment line item.

#### Signature

`public RichMessaging.AbstractTiming timingValue {get; set;}`



#### Property Value

Type: [RichMessaging.AbstractTiming](https://developer.salesforce.com/docs/platform/apex-ref/references/abstracttiming/apex-class-richmessaging-abstracttiming.md#abstracttiming-class)

## PaymentLineItem Methods

The following are methods for `PaymentLineItem`.

