---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 826cf02c6cd4336195b477c76bd2a8a861af0366f4c660248fdb7334a1b7d2c2
title: Cart Reference
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/references/v62.0/commerce-apex-reference/cart-reference.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cart-reference.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ef4f6c056fa323a5f8d681a669c263596ee587d064f02a8da8bab9113d252eb4
products:
  - B2B Commerce
---
# Cart Reference

**important:** Pre-release extensions are made available to encourage development and testing and to provide early feedback. They are not recommended for use in a live production implementation.

The `CartExtension` namespace contains the following extensible base Apex classes:

- [CartCalculate](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/CartCalculate.md) (GA)
- [InventoryCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/InventoryCartCalculator.md) (Pilot)
- [PricingCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/PricingCartCalculator.md) (GA)
- [PromotionsCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/PromotionsCartCalculator.md) (GA)
- [ShippingCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/ShippingCartCalculator.md) (GA)
- [TaxCartCalculator](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/cartextension/TaxCartCalculator.md) (GA)

## Limitations

CartCalculate is currently limited to the following set of cart and checkout operations:

- AddItemToCart
- EditCartItem
- StartCheckout
- PatchCheckout (address, set delivery method)
- DeleteCartItem
- AddCoupon
- DeleteCoupon

## See Also

- [Inventory Reference](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/inventory-reference.md)
- [Pricing Reference](https://developer.salesforce.com/docs/commerce/salesforce-commerce/references/comm-apex-reference/pricing-reference.md)
