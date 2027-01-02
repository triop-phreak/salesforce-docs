---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7df11cbecac32899fe7dc4797335194dff8900dded005d8d3ec6c82642a82f24
title: B2BCheckoutController Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-sfdc-checkout/b2bcheckoutcontroller/apex-class-sfdc-checkout-b2bcheckoutcontroller.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-class-sfdc-checkout-b2bcheckoutcontroller.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1116ce034ed066d8a146d01b07da2f2358af63ece0167c5eac9a9ac4e68b33de
products:
  - Salesforce Platform
---

# B2BCheckoutController Class

Communicate with simple checkout Apex methods to work with data related to B2B Commerce checkout.

## Namespace

[sfdc_checkout](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-namespace-sfdc-checkout.md)

## Usage

You must specify the `sfdc_checkout` namespace when creating an instance of this class.

-   **[B2BCheckoutController Methods](#b2bcheckoutcontroller-methods)**  


## B2BCheckoutController Methods

The following are methods for `B2BCheckoutController`.

-   **[licenseCompliance(cartId, orderId)](#licensecompliancecartid-orderid)**  


    If you implement your own cart-to-order process without invoking the Cart to Order flow core action, you must invoke this method to correctly track your orders for GMV (Gross Merchandise Value) recognition.


### licenseCompliance(cartId, orderId)

If you implement your own cart-to-order process without invoking the Cart to Order flow core action, you must invoke this method to correctly track your orders for GMV (Gross Merchandise Value) recognition.

#### Signature

`public static void licenseCompliance(String cartId, String orderId)`



#### Parameters

-   **_cartId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The `cartId` of a web cart from which an order is created.

-   **_orderId_**:

    Type: [String](https://developer.salesforce.com/docs/platform/apex-ref/ns-system/string/apex-methods-system-string.md#string-class)

    The `orderId` of the order you created from the cart.


#### Return Value

Type: Void

