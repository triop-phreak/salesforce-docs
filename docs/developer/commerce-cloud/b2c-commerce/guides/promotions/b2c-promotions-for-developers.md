---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a00a949e1c45842a9d689588875046e9cb49e5f9c4178f7da3f52a949186777
title: Customize Promotions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/b2c-commerce/guides/promotions/b2c-promotions-for-developers.md
canonical_url: https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/guide/b2c-promotions-for-developers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d6705aece289b2bb58e3288725bdd36e4657676b2c699b1fd03ba63b07ba546
products:
  - B2C Commerce
---
# Customize Promotions

When configuring promotions for Salesforce B2C Commerce, extend your application to meet your unique campaign and promotion requirements using components such as:

- Business objects: add or change existing campaign, promotion, and promotion qualifier [business objects](https://developer.salesforce.com/docs/commerce/pwa-kit-managed-runtime/custom-objects/b2c-business-objects.md) to customize your application.
- APIs: use the B2C Commerce APIs that are specific for promotions.
- Templates: add or change templates.

Implement the following promotion types, which aren't included automatically in B2C Commerce:

- [Choice of Bonus Product Discount](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_choice_of_bonus_product_discount.htm)
- [Alert On Approaching Discount](#alert-on-approaching-discounts)

Customize your code to show [different promotional messages](#displaying-two-promotional-messages) on the product detail page, depending on if the product is a qualifying or discounted product (or both) for a promotion for which a customer qualifies. Use an alternate way to calculate tax for line items in an order, especially if your back-end systems can't handle order-level discounts.

Use the B2C Commerce APIs and Business Manager to handle qualifiers, such as source codes and coupons.

- Redirect customers programmatically when they enter source codes. See [URL Call to Pipeline Start Node for Source Codes](https://help.salesforce.com/s/articleView?id=cc.b2c_url_call_pipeline_start_node_for_source_codes.htm).
- [Dynamically map an incoming URL](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_mapping_of_incoming_url_for_source_codes.htm) to navigate to a specific page or pages.
- Configure your coupons so that customers can [redeem multiple coupon codes](https://help.salesforce.com/s/articleView?id=cc.b2c_apis_for_coupons.htm) in the same order.

## Bonus Discount Promotions

Bonus products are a special, more complex discount than typical monetary or percentage discounts.

Bonus discounts describe the actual bonus products granted by the promotion rule. The current XML schema supports the definition of SKU lists of bonus products.

```xml
<xsd:complexType name="Bonus">
 <xsd:choice>
  <xsd:element name="bonus-products" type="BonusProductList" />
 </xsd:choice>
</xsd:complexType>
<xsd:complexType name="BonusProductList">
 <xsd:sequence>
  <xsd:element name="product-id" type="Generic.NonEmptyString.256" minOccurs="1" maxOccurs="unbounded" />
 </xsd:sequence>
</xsd:complexType>
```

## Displaying Two Promotional Messages

Customize your code to show different promotional messages on a product detail page, depending on whether the product is a qualifying or discounted product (or both) for a promotion for which a customer qualifies. This communicates a different message on the qualifying product than on the participating products.

For example, if you wanted to offer a gift with a purchase, you might want to say something like Buy a Sawzall and get a FREE Sawzall Blade Set - \$19.99 Value! on qualifying products, and Receive this Blade Set FREE with Purchase of Any Sawzall! on the discounted product. This doubles the potential exposure for a particular promotion, and hopefully, increases product revenue.

This feature isn't implemented in SiteGenesis. To implement this feature, you must add a custom attribute to handle the message for a qualifying product, and you must change your storefront code to show different promotion messages using specific APIs. If you don't change your storefront code, Salesforce B2C Commerce behaves as before (see Case C in the table below).

### How Do I Change My Storefront Code?

Use these methods to show different messages for a promotion on the product detail page, depending on the role the product plays in the promotion (qualifying or discounted).

| Method                                                                         | Description                                                                                                                                                                                |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `PromotionPlan.getProductPromotionsForQualifyingProduct(Product) : Collection` | Returns the product promotions for which the specified product is a qualifying, but not a discounted product.                                                                              |
| `PromotionPlan.getProductPromotionsForDiscountedProduct(Product) : Collection` | Returns the product promotions for which the specified product is a discounted (and possibly also a qualifying) product. It also returns promotions where the specified product is a bonus |

These methods provide an alternative to `PromotionPlan.getProductPromotions(Product) : Collection`. See the API documentation for details.

To use the new API methods, do the following:

1.  Define a custom attribute on the Promotion object type, for example, calloutMsg2, to hold the callout message relevant for qualifying products. Use the existing attribute calloutMsg for discounted products.
    - Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Administration > Site Development > System Object Types > _promotion_ > Attribute Definitions tab**, use the same parameters as for `calloutMsg.` Make sure you include your callout message attribute in an Attribute Grouping (click **Attribute Grouping** tab)
2.  Change all promotions to define two separate callout messages. If you don't want different messages for the two cases, duplicate the callout message to both attributes.
    - Click App Launcher ![App Launcher](https://developer.salesforce.com/media/shared/appLauncher.png) and then select **Merchant Tools** > **_site_** > **Online Marketing** > **Promotions** > **_promotion,_**. Enter information into the Qualifying Callout Message2 field that you just created.
3.  Change the storefront templates.

    - SiteGenesis currently uses template code such as the following to show information about the highest ranked promotion associated with a product:

      ```xml

                  promotions.isml
      <isset name="promos" value="${dw.campaign.PromotionMgr.getActiveCustomerPromotions().getProductPromotions(pdict.Product)}" scope="page"/>
      <isloop items="${promos}" var="promo">
          <!-- display calloutMsg for first returned promotion (omitted) -->
          <isbreak/>
      </isloop>
      ```

    - Replace this method call with code such as the following, which shows one of two different messages, depending on the relation of the product to the promotion:

      ```xml
      promotions.isml (new)
      <isset name="activeCustomerPromos" value="${dw.campaign.PromotionMgr.activeCustomerPromotions}" scope="page" />
      <isset name="productPromos" value="${activeCustomerPromos.getProductPromotions(pdict.Product)}" scope="page" />
      <isif condition="${! empty(productPromos)}">
        <isloop items="${productPromos}" var="promo">
          <isif condition="${activeCustomerPromos.getProductPromotionsForQualifyingProduct(pdict.Product).contains(promo)}">
           <isprint value="${promo.custom.calloutMsg2}" encoding="off"/>
          <iselse>
            <isprint value="${promo.calloutMsg}" encoding="off"/>
          </isif>
          <isbreak/>
        </isloop>
      </isif>
      ```

For more information, see [Product Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_product_promotions.htm).

## Sample Extensions for Promotions

Use these approaches to extend Salesforce B2C Commerce to meet your unique campaign and promotion requirements:

| If you want to...                                                                                                             | The implementation might look like...                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| ----------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Display popup storefront ads for a featured campaign                                                                          | <ul><li>Create additional attributes that the merchant or marketer can manage by entering text to be used as a popup window title and HTML to be used to populate the window body.</li><li>Define the business logic the system will use to determine when, where and which popup ad to show if more than one is defined.</li></ul>                                                                                                                                                                                          |
| Implement dynamic messaging in the cart for order promotions, such as: Spend X more and be eligible for an additional 10% off | <ul><li>Define additional attributes that merchant can use to control message text and identify custom threshold values.</li><li>Define the business logic used to dynamically calculate how much more a consumer must spend to qualify for an order promotion discount.</li><li>Define the presentation logic for rendering the dynamic message in the cart.</li></ul>                                                                                                                                                      |
| Map promotions to print catalogs                                                                                              | <ul><li>Use the source code framework to implement this functionality, which also lets the merchant trigger the pricing (using price books) and promotions featured in that catalog, and define storefront redirect behavior.</li><li>Create source codes.</li><li>Map source codes to promotions, price books.</li><li>Add a text entry box to the storefront where consumers can provide the catalog source code.</li></ul>                                                                                                |
| Attach images to promotions as attention grabbers within the storefront                                                       | <ul><li>Create icons that represent _hot deals_ or _free shipping,_ for example.</li><li>Map these images to the general image attribute for each promotion.</li><li>Define the presentation logic and handling of these images in the storefront.</li></ul>                                                                                                                                                                                                                                                                 |
| Implement custom landing pages for campaigns or promotions that are featured in email campaigns                               | <ul><li>Create custom landing page content assets.</li><li>Define logic for rendering content asset on a custom landing page.</li><li>Share links to custom landing pages with the marketing team.</li><li>Consider using the source code framework. This framework already contains logic to handle a link that redirects to specified page (custom landing page). Additionally, the link can activate the associated promotions and price books. Analytics for source code conversion is standard functionality.</li></ul> |
| Modify how promotions are processed                                                                                           | <ul><li>Modify the CalculateCart.ds script to meet your requirements.</li></ul>                                                                                                                                                                                                                                                                                                                                                                                                                                              |

**note:** Modification details will depend on your specific implementation.

## Alert on Approaching Discounts

Salesforce B2C Commerce can calculate discounts for which a basket almost qualifies. These discounts are called approaching discounts or upsell discounts. The API retrieves the collection of discounts that almost qualify and shows a message for one or more of them in the storefront.

These promotion types have an Alert flag in Business Manager that controls whether customers are notified of the promotion before they fully meet the merchandise conditions:

- Order: with amount of order merchandise total
- Shipping: with amount of shipment merchandise total

If the Alert flag is set, specify a monetary value threshold that determines how close the customer must be in order to be notified of the discount. If the value is omitted, the customer is alerted as long as their basket is under the discount threshold. For tiered promotions, the alert only triggers for the lowest tier.

### Examples

Suppose a merchant has three active promotions:

| Promotion | Description                                | Enable upsells | Upsell threshold |
| --------- | ------------------------------------------ | -------------- | ---------------- |
| 1         | 10% off orders over \$150                  | true           | 50               |
| 2         | 20% off orders over \$200                  | true           | 75               |
| 3         | Free ground shipping for orders over \$200 | true           | 60               |

**Case 1**

A customer has \$140 worth of merchandise in their cart, but doesn't qualify for any of the promotions. The API returns all three approaching discounts because the cart is within the thresholds defined by all three promotions.

**Case 2**

A customer has $150 worth of merchandise in their cart and receives 10% off their order due to Promotion 1. The merchandise total is now $135. The basket is within the threshold for Promotion 2, so the customer sees the upsell message for Promotion 2:

`"Buy $65 more worth of merchandise and receive '20% off orders over $200.00'"`

The customer doesn't see upsell message for Promotion 3 because the merchandise total after order discounts is $135, which is less than $140 and therefore not within the threshold range defined by that promotion.

**note:** B2C Commerce doesn't consider the exclusivity or rank of promotions in the PromotionPlan during this process. The reason is that the rank of two promotions that are based on the amount of merchandise total is irrelevant if the cart satisfies one condition threshold but not the other. In this case, the cart receives the discount for the promotions whose condition is satisfied, regardless of rank. Only when the cart satisfies the thresholds for both, can rank make a difference.

### Adding Approaching Discounts to Your Application

Additional support is needed for this feature to your storefront application. To help you, we’ve provided this feature in the SiteGenesis application as follows:

- In the SiteGenesis demo data, all order promotions of type With amount of qualifying products and shipping promotions or With amount of shipment qualifying products have Enable Upsells set to true with thresholds defined.
- The cart page shows order and shipping promotions for which customers almost qualify.
- The shipping page shows shipping promotions for which the customer almost qualifies.

### Use These APIs

Use these APIs to implement approaching discount in your application.

**ApproachingDiscount**

The API class ApproachingDiscount, which represents a discount that a customer almost qualifies for based on the merchandise in their cart has these methods:

| Method                                      | Description                                                                                                                       |
| ------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `Discount getDiscount()`                    | The discount the customer receives if they add more merchandise to the cart.                                                      |
| `Money getConditionThreshold()`             | The amount of merchandise required in the cart in order to receive the discount.                                                  |
| `Money getMerchandiseValue()`               | The amount of merchandise in the cart contributing towards the condition threshold (is always less than the condition threshold). |
| `Money getDistanceFromConditionThreshold()` | The amount of additional money needed in the order or shipment to receive the discount.                                           |

**DiscountPlan**

The API class DiscountPlan, which retrieves the collection of discounts the cart almost qualifies for has these methods:

| Method                                                                                         | Description                                                                                                                                                                                                                                                                                                                     |
| ---------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Collection getApproachingOrderDiscounts()`                                                    | Gets the collection of order discounts that the LineItemCtnr almost qualifies for based on the merchandise total in the cart. Here almost is controlled by thresholds configured at the promotion level.                                                                                                                        |
| `Collection getApproachingShippingDiscounts(Shipment shipment, Collection shippingMethods)`    | Gets the collection of shipping discounts that the passed shipment almost qualifies for based on the merchandise total in the shipment. Here almost is controlled by thresholds configured at the promotion level. This method only returns discounts for shipping promotions that apply to one of the passed shipping methods. |
| `Collection getApproachingShippingDiscounts(Shipment shipment, ShippingMethod shippingMethod)` | Same as before, but filters by only a single shipping method.                                                                                                                                                                                                                                                                   |

B2C Commerce calculates approaching promotions based on DiscountPlan and not the cart directly. DiscountPlan is a formal description of discounts to be applied on a line item. B2C Commerce calculates the discounts themselves based on a specific set of promotions, that is, the PromotionPlan. It only selects approaching discounts from promotions in the original PromotionPlan. Removing discounts from the DiscountPlan has no effect on the approaching discounts returned by the API, and isn't supported.

**How the APIs Work**

Order promotions - The API retrieves the approaching order discounts of an order. An order can have approaching discounts even if it has actual applied discounts. To determine the approaching discounts, B2C Commerce:

1.  Reviews each non-applied order promotion in the original PromotionPlan with the enable upsells flag on.
2.  Determines if the order is within the condition threshold for the promotion rule by comparing the merchandise total of the DiscountPlan after product and order discounts are applied against the condition threshold.
3.  If the merchandise total is within the range, includes the promotion in the returned collection. This collection can include multiple order promotions.
4.  Sorts the returned collection by the condition threshold ascending. Merchants typically want to show one promotion that represents the smallest amount of merchandise the customer must add to the cart to get a discount. Some merchants, however, want to show multiple messages. For example: "10% off orders over $200. 20% off orders over $300".

Shipping promotions - Approaching shipping discounts are calculated in a similar way. The API retrieves the approaching shipping discounts for each shipment in an order based on a set of shipping methods. A shipment can have approaching shipping discounts even if it has actual applied shipping discounts. When determining the approaching discounts, B2C Commerce:

1.  Reviews each non-applied shipping promotion in the original PromotionPlan with the enable upsells flag on.
2.  Filters promotions that don't apply to any of the included shipping methods.
3.  For each remaining promotion, determines if the shipment is within the condition threshold for the promotion rule. It determines this by considering the merchandise total of the shipment before other shipping discounts (and after product and prorated order discounts).
4.  Sorts the returned collection by the condition threshold ascending. This collection can include multiple shipping promotions.

**Example**

Using the API, retrieve the list of approaching promotions from within a template and show the appropriate messages, as shown in this example:

```xml
<!-- Approaching order promotions -->
 <isset name="DiscountPlan" value="${dw.campaign.PromotionMgr.getDiscounts(pdict.Basket)}" />
 <isloop items="${DiscountPlan.getApproachingOrderDiscounts()}" var="orderDiscount">
  Buy <isprint value="${orderDiscount.getDistanceFromConditionThreshold()}" />
  more worth of merchandise and receive:
  ${orderDiscount.getDiscount().getPromotion().getCalloutMsg()}<br/>
 </isloop>
<!-- Approaching shipping promotions (for default shipment) -->
 <isset name="Shipment" value="${pdict.Basket.getDefaultShipment()}" />
 <isset name="ShippingMethods" value=
 "${dw.order.ShippingMgr.getShipmentShippingModel(Shipment)
 .getApplicableShippingMethods()}" />
 <isloop items="${DiscountPlan.getApproachingShippingDiscounts(Shipment, ShippingMethods)}" var="shippingDiscount">
  Buy <isprint value="${shippingDiscount.getDistanceFromConditionThreshold()}" />
  more worth of merchandise and receive:
  ${shippingDiscount.getDiscount().getPromotion().getCalloutMsg()}<br/>
 </isloop>
```

## Product Shipping Promotion Elements

The `product.xsd` schema supports product shipping promotions.

Import and export product shipping promotions that are specified in `promotions.xsd` support the following elements:

- `<shipping-methods>` in `ProductPromotionRule`.
- `<fixed-price-shipping>` and `<free-shipping>` in `SimpleProductDiscount` and `TieredProductDiscount`.

## APIs for Promotions

Create Salesforce B2C Commerce promotions in a B2C Commerce tool (such as Business Manager) and access these promotions via the B2C Commerce API.

### Promotion Pipelets

Use the `AddBonusProductToBasket` pipelet to implement a [choice of bonus product discount](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_choice_of_bonus_product_discount.htm).

### Promotion Scripting APIs

Access B2C Commerce promotions via the scripting API, which provide a well-defined process that identifies, prioritizes, and applies promotions:

1.  Manipulate the result of each process step
2.  Implement custom business rules
3.  Expose relevant promotion information

Access to B2C Commerce promotions is via the classes available in the dw.Campaign package.

Use the `dw.Order` package for certain promotion types.

- `BonusDiscountLineItem`
- `CouponLineItem`
- `PriceAdjustment`
- `ProductShippingLineItem`
- `ShippingMgr`
- `ProductLineItem` (See [API Bonus Promotion Positioning](#api-choice-of-bonus-product).)

To learn about specific promotion areas, see the Related links section below.

**note:** APIs are release-specific and subject to change. Check the API documentation for the release you are using.

### API: Storefront Search for Products Eligible for Promotion

Use the Salesforce B2C Commerce API to search for all products that are eligible for a promotion, whether they are qualifying or discounted. Search for qualifying products only, discounted products only, or both.

Use the _PromotionProductType_ input parameter in the _Search_ pipelet and the _ProductSearchModel_ scripting class to perform this level of search.

- Valid values for the B2C Commerce Script API parameter are: _all_, _bonus_, _discounted_, _parameter_, and _qualifying_.
- Valid values for the pipelet parameter are _all_, _qualifying_, and _discounted_.

**note:** For the Search pipelet, the same product can be returned by all three types of search. This behavior is different than the API methods _PromotionPlan.getProductPromotionsForQualifyingProduct(Product)_ and _getProductPromotionsForDiscountedProduct(Product),_ which never return the same promotion for a given product.

The products returned by this type of product search depend on the class of the promotion and other aspects of its configuration. The rules are listed below.

**All Promotion Types**

For all promotion types, the promotion must be marked as _searchable_ if you want to search for products using that promotion. A product isn't returned by a product search if it's globally excluded, and the individual promotion doesn't disable global product exclusions.

There are additional rules, as follows, by promotion class:

**Product Promotions**

For product promotions, a search for qualifying or discounted products returns a product if that product satisfies the qualifying or discounted product rule, respectively.

**Order Promotions**

For order promotions:

- A product isn't returned by a search if it satisfies the order promotion excluded products rule.
- If the promotion has an explicit qualifying product rule (for example, only products in a specific category qualify), a product must satisfy the rule in order to be returned by a qualifying product search.
- If the promotion doesn't have an explicit qualifying product rule, all products are returned by a qualifying product search.
- If the order promotion is configured so that discounted products is equal to qualifying products, a discounted product search will return the same products as a qualifying product search. Otherwise, all products participating in the discount are returned by a discounted product search.

**Shipping Promotions**

For shipping promotions:

- If the promotion has an explicit qualifying product rule (for example, only products in a specific category qualify), a product must satisfy the rule in order to be returned by a qualifying product search.
- If the promotion doesn't have an explicit qualifying product rule, all products are returned by a qualifying product search.
- No products are returned by a discounted product search because this makes no sense for shipping promotions.

**important:** You must rebuild the product index for this feature to take effect. Because only promotions marked as _searchable_ are included, if you don't want the behavior to occur, explicitly mark all shipping and order promotions as _not searchable._ In general, if you don't use this feature in the storefront, it's better to mark promotions as _not searchable_, because setting them to _searchable_ will increases indexing time.

### API: Product Promotional Price

Use the Salesforce B2C Commerce APIs to show the promotional price of a product on the product detail page or on a product list.

The API provides the calculated price of an item via the `getPromotionalPrice` method (of the `dw.campaign.Promotion` class) if there is an applicable item level promotion (\$ off, % off, or fixed price promotions without qualifying products only).

**note:** The customer will only see promotions for which they are eligible.

#### Example

To calculate the promotional price, the `getPromotionalPrice` method uses the current sales price of the product for quantity 1.0, and applies the discount associated with the promotion to this price. If the product price is \$14.99, and:

| The promotion discount is... | The method will return... |
| ---------------------------- | ------------------------- |
| 10%                          | \$13.49                   |
| \$2                          | \$12.99                   |
| \$10.00 fixed price          | \$10.00                   |

To calculate the promotional price using the second version of the method (`getPromotionalPrice(product : Product, optionModel : ProductOptionModel`) using the `ProductOptionModel` parameter, consider a product base price of $15.00 and a selected options surcharge of $5.00.

| The promotion discount is... | The method will return... |
| ---------------------------- | ------------------------- |
| 10%                          | \$18.00                   |
| \$2                          | \$18.00                   |
| \$10.00 fixed price          | \$15.00                   |

For percentage discounts, the discount is applied to the option surcharge, and for the other discount types, it only applies to the base product price.

#### dw.campaign.Promotion

**Promotional Price**

This class provides the following methods to calculate the promotional price of a product without actually adding the product to the basket and applying the promotion using the PromotionMgr API:

- `getPromotionalPrice(product : Product) : Money`
- `getPromotionalPrice(product : Product, optionModel : ProductOptionModel) : Money`

These methods are useful on product pages when you want to show the actual product price to the customer. These methods are restricted to simple product promotions without qualifying products and of discount type _percentage,_ _amount_ or _fixed price._ The methods don't consider the case of multiple promotions applying to a single product. As a result, there might be cases where the returned price doesn't reflect the actual charge to a consumer; but the methods should return accurate values in most scenarios.

**Promotion Class**

When using the `getPromotionClass()` method, consider the following:

- A promotion can be combined in the shopping cart with other active product promotions, resulting in a different price reduction. Promotional price isn't considered for product sorting. The API doesn't consider dependencies between promotions.
- When implementing this feature, consider the currently selected product options. If a product option is selected by the customer, the _value_ of the promotional discount message should be calculated on the total value of the item (which would include _surcharges_). For example, if the currently selected product options add a surcharge to the product, a "10% off promotion" should also take 10% off the surcharge.

### API: Shipping for Promotions

While promotions are evaluated and applied as one step of the basket calculation, other steps are:

- Determining product prices
- Calculating taxes
- Calculating shipping costs

Use the Salesforce B2C Commerce APIs to calculate and access shipment-level and product-level shipping costs. When using the `applyShippingCost` method (`dw.Order.ShippingMgr` Class), for example, the cart calculation script is simple:

```javascript
{
 ...
  dw.order.ShippingMgr.applyShippingCost(basket)
 ...
}
```

#### dw.order.ProductShippingLineItem Class

Use the B2C Commerce APIs to access product shipping costs. Product line items can have one dependent shipping line item. This shipping line item represents either the fixed or the surcharged shipping cost for this product line item. The price of the shipping line item is per product unit, and the shipping line item has a quantity field. The product shipping line item only exists if the product has individual shipping cost.

The following sample script accesses the product shipping costs:

```javascript
for(productLineItem : ProductLineItem, shipment.productLineItems)
{
	shippingLineItem : ProductShippingLineItem = productLineItem.shippingLineItem;
	if(shippingLineItem != null)
	{
		cost : Money = shippingLineItem.price;
	}
}
```

The following methods of this class support product shipping discounts:

- `getAdjustedGrossPrice() : Money`
- `getAdjustedNetPrice() : Money`
- `getAdjustedPrice() : Money`
- `getAdjustedTax() : Money`
- `getPriceAdjustments() : Collection`

#### dw.order.Shipment Class

Use the methods of this class to return the accumulated value of all shipment shipping line items and all product shipping line items in the shipment. If any of these shipping line items is N/A, the total price is N/A.

#### dw.order.ShippingLineItem Class

With this class, create, retrieve, and remove arbitrary shipping price adjustments (that is, price adjustments not controlled by B2C Commerce) and associate those adjustments with a specific shipping line item. This is useful for merchants who use multiple shipping line items to model various types of shipping charges, instead of just the standard shipping line item for all shipping costs.

#### dw.order.LineItemCtnr Class

The methods of this class return the accumulated value of all shipment shipping line items and all product shipping line items in the container. If any of these shipping line items is N/A, the total price is N/A.

#### dw.campaign.PromotionPlan

Fetch applicable shipping promotions during checkout using the methods in this class. Show _potential_ shipping promotions to the customer during the checkout process.

**note:** The SiteGenesis application doesn't show shipping promotions for unselected shipping methods.

### API Choice of Bonus Product

When implementing a choice of bonus product discount, use both scripting APIs and pipelets.

#### Salesforce B2C Commerce Script APIs

Use these B2C Commerce Script API classes to access the choice of bonus product discount feature:

- `dw.order.BonusDiscountLineItem`
- `dw.order.LineItemCtnr (getBonusDiscountLineItems())`
- `dw.campaign.BonusChoiceDiscount`

#### Pipelets

The `AddBonusProductToBasket` pipelet adds a bonus product to the basket associated with a specific bonus discount line item. This pipelet doesn't set the price of the bonus product. Salesforce B2C Commerce sets the price of selected bonus products when applying discounts.

Your code must use this pipelet instead of the standard `AddProductToBasket` pipelet to add bonus items to the basket.

When the `ProductLineItem` representing the selected bonus product is created using this special pipelet, it acts like a normal ProductLineItem. All normal methods can be called on it.

It is the responsibility of application logic to prevent the line items from being modified unexpectedly. For example, your application shouldn't let the customer change the quantity of the line item in the cart beyond the limits allowed by the discount, or change the product associated with the line item to a non-discounted product.

### APIs for Get Promotion Products

Using the Salesforce B2C Commerce APIs, search for all qualifying/discounted products that are associated with one or more product promotions and show them in one place on the storefront, giving customers more information and choices to help make better buying decisions.

For example, a storefront home page shows a promotion teaser "Buy 3 Shirts Get 1 Free". When the customer clicks the teaser, a list of all the qualifying shirts appears. Shirts that are sold out aren't included on the list. The customer can then refine the list by brand and sort the list by price. An example of refining search results by multiple promotions, is to filter search results to return products that qualify for either a 20% discount or a free bonus item.

**note:** This API only works for promotion type _Product._

The APIs for _Get promotion products_ are based on storefront search and can therefore be combined with other search refinements such as category, price, brand, and color.

#### Refining by Multiple Promotions

**note:** Refining by multiple promotions only works when the feature toggle, `Enable Multiple Promotions on Refinements`, is enabled. To enable the feature toggle, contact Customer Support.

Programmatically refine by multiple promotions using the following:

- B2C Commerce API (SCAPI): Use the `refine` parameter with the [Shopper Search `productSearch` endpoint](https://developer.salesforce.com/docs/commerce/commerce-api/references/shopper-search?meta=productSearch), for example: `refine=pmid=20-off-clothes|15-off-shoes`.
- Pipelet: use the `Search` pipelet to pass in a promotion ID value.
- B2C Commerce Script API: use the `dw.catalog.ProductSearchModel` B2C Commerce Script API to pass in a promotion ID value.
- Pipeline: use `Search URL` (in the Search pipeline) for a search result refined by multiple promotions.

The promotion ID is consumed by the Search pipelet and the search result contains only products for both promotions. To refine your search by multiple promotions via, use the `promotionID` parameter to enter a list of promotion IDs, separated by |, for example, `10%OFF|20%OFF.`

The following `dw.catalog.ProductSearchModel` methods support this feature:

| Method                                        | Description                                                                                  |
| --------------------------------------------- | -------------------------------------------------------------------------------------------- |
| `getProducts() : String`                      | Returns the products in the search results.                                                  |
| `getPromotionID() : String`                   | Returns the promotion with the specified ID.                                                 |
| `setPromotionIDs(List promotionIDs) : String` | Specifies multiple promotion ids used for the search query. Supports up to 30 promotion IDs. |

When using the Search URL sub-pipeline, the value of the URL parameter `pmid` contains a list of promotion IDs separated by |, for example:

`.../search?prefn1=color&prefv1=red|green &pmid=10%OFF|FREE_BONUS`

#### Promotion Types and Discounts

Promotions can have qualifying or discounted products, or both. In many cases, qualifying and discounted products are the same. For the various combinations of promotion types and discount types, products of a promotion are returned by these APIs as follows:

<table><col /><col /><col /><thead><tr><th>Promotion type</th><th>Discount type</th><th>Products returned</th></tr></thead><tbody><tr><td><p>Without qualifying products</p> <p>With amount of qualifying products</p> <p>With number of qualifying products</p></td><td><p>Percent Off</p> <p>Amount Off</p> <p>Fixed Price</p>Percent Off Product Options<p>Price From Price Book</p> <p>Fixed Price Shipping</p> <p>Free Shipping</p></td><td><p>Discounted products/options</p></td></tr><tr><td><p>Buy X For Total</p></td><td><p>n/a</p></td><td><p>Discounted products</p></td></tr><tr><td><p>Buy X Get Y</p></td><td><p>Percent Off</p> <p>Amount Off</p> <p>Fixed Price</p> <p>Price From Price Book</p> <p>Free</p></td><td><p>Qualifying and discounted products</p></td></tr><tr><td><p>Without qualifying products</p> <p>With amount of qualifying products</p> <p>With number of qualifying products</p></td><td><p>Bonus Products</p> <p>Choice Of Bonus Products</p></td><td><p>Qualifying products</p></td></tr></tbody></table></sfdocstbl>

#### Business Manager

To use this feature, you must set the promotion to _searchable_ in Business manager. B2C Commerce considers a product promotion to be searchable if its _Searchable_ flag is set to _True_ and if it's active at any time 20 days in the past, any time 20 days in the future, or is currently active in the context of a campaign or A/B test.

When you create a new promotion or update the product rule of an existing promotion, you must perform a full rebuild of the product search index to include the updated promotion details. When the customer searches for a product in the storefront, and B2C Commerce executes a specific promotion ID, B2C Commerce looks for products that have this promotion ID incorporated into their index documents.

Promotion price and price book conditions are evaluated based on the price books assigned to the site at index time. Price books assigned to a session programmatically during run time aren't considered.

#### Example: Storefront Implementation

This is a storefront implementation example:

The Search pipeline supports the `pmid` (promotion ID) parameter. Use this in your application to show a promotion within a content asset.

- Suppose you create a promotion with the following values:
  - ID: 40off-womenfootwear-selected
  - Description: 40% Off dark Women's Shoes priced \$50 or more
  - Enabled: Yes
  - Searchable: Yes
  - Promotion Class: Product Without Qualifying Products
  - Discounted Products: Products in category _womens-footwear(Footwear)_ or subcategories, and with price >= \$50.00, and with attribute color = black, brown, or navy.
- Next, you add an image that shows the add called: _Save Up To 40% On Select Women's Footwear Styles._
- Next, you create a content asset (or edit an existing one) to contain a promotion search link as follows:

  _/Search-Show?pmid=40off-womenfootwear-selected_ on the image _Save Up To 40% On Select Women's Footwear Styles._

### APIs for Deal of the Day

Use the Salesforce B2C Commerce APIs to run a series of time-based promotions, such as "deal of the day" campaigns, by using methods that retrieve specific promotions within a campaign, based on time.

Multiple deal of the day campaigns can run at the same time (deal of the day, week, month, or year), where the storefront user will see the currently active deal, the number of missed deals, and the number of upcoming deals. Each deal is a promotion. All deals of the day are bundled in a campaign.

- Use the following methods from the `dw.campaign.PromotionMgr` class to retrieve promotions by the dates they are active. These methods differ from methods such as `getUpcomingPromotions()` in that they retrieve promotions assigned to a specific campaign and active within a specific date range, including past dates.
  - `getActivePromotionsForCampaign(Campaign campaign, Date from, Date to) : PromotionPlan`
  - `getActiveCustomerPromotionsForCampaign(Campaign campaign, Date from, Date to) : PromotionPlan`
- Use the following method from the `dw.campaign.PromotionPlan` class to sort promotions by start date.
  - `getPromotions(int sortOrder) : Collection`
- Use the following methods from the dw.campaign.Promotion class to access start and end dates.
  - `getStartTime() : Date`
  - `getEndTime(): Date`

### API: Bonus Promotion Positioning

When you configure bonus product promotions such as Buy any television, and get a free remote control, you might want the free remote to appear immediately after the television in the cart.

By default, Salesforce B2C Commerce sorts bonus products at the end of the cart. If the customer purchases any other merchandise, the free remote will most likely be positioned after the new items. By default, there is no programmatic connection between a bonus product and its qualifying product's product line items through the API.

Use the following methods, however, to determine the qualifying products that trigger a bonus product for a product promotion that is based on a number of qualifying products. Use this to show bonus products together with their _triggering_ products in the cart. To activate these methods, you must enable them via a [promotion site preference](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_promotion_preferences.htm). When this preference is enabled, B2C Commerce consolidates bonus products into a single product line item. These are the methods, located in the dw.order package, and the ProductLineItem class:

<table><col /><col /><thead><tr><th>Method</th><th>Description</th></tr></thead><tbody><tr><td>ProductLineItem getQualifyingProductLineItemForBonusProduct();</td><td><p>Returns the ProductLineItem that qualified the basket for this bonus product. This method is only applicable if the product line item is a bonus product line item, and if the promotion is a product promotion with a <emph>number of qualifying products</emph> that grants a bonus-product discount.</p> <p>If these conditions aren't met, the method returns null.</p> <p>If there are multiple product line items that triggered this bonus product, the method returns only the last one by position within the order.</p></td></tr><tr><td>Collection getRelatedBonusProductLineItems();</td><td><p>Returns all bonus product line items for which this line item is a qualifying product line item. This method is usually called when rendering the cart so that bonus products can be shown next to the products that triggered their creation.</p></td></tr></tbody></table></sfdocstbl>
SiteGenesis shows bonus products immediately after the qualifying products that triggered their creation with no changes to templates. Bonus products that don't have a clear qualifying product appear at the end of cart.

It isn't possible to import an order in such a way to indicate a connection between a bonus product line item and a qualifying product line item. (The _bonus_ flag isn't included in order export.)

### Promotion APIs for A/B Testing

Use the Salesforce B2C Commerce APIs for when a promotion is assigned to an A/B test and not to a campaign. These classes return a placeholder campaign, representing A/B tests, for API methods that return or process a campaign instance, when an A/B test (not a campaign) is in effect.

- `dw.campaign.Campaign`
- `dw.campaign.CampaignMgr`
- `dw.campaign.Promotion`
- `dw.campaign.PromotionMgr`

  **note:** Returned PromotionPlans don't contain multiple Promotion objects with the same ID.

- `dw.campaign.PriceAdjustment`

  **note:** A/B tests are just another case of a promotion without an associated campaign.

The method `Promotion.getCampaign.getCustom` isn’t accessible when a promotion is assigned to an A/B test and not a campaign. The method returns an empty map because this object isn't derived from an extensible object. The method promotions.campaign is a dummy object, which is an instance of `dw/object/ExtensibleObject.java`. When the method promotions.campaign.custom is called, the getCustom method on `dw/object/ExtensibleObject.java` is called and returns the “ExtensibleObjectAttributes id“ value. When a promotion or price adjustment is the result of an A/B test, the method Promotion.getCampaign.getID() always returns AB Testing.

When a promotion or price adjustment is the result of an A/B test, these methods return the following:

| With this method...                 | Returns...                 |
| ----------------------------------- | -------------------------- |
| `Promotion.getCampaign`             | placeholder campaign       |
| `Promotion.getCoupons`              | empty collection           |
| `Promotion.getCustomerGroups`       | empty collection           |
| `Promotion.getSourceCodeGroups`     | empty collection           |
| `Promotion.isBasedOnCoupon`         | false                      |
| `Promotion.isBasedOnCoupons`        | false                      |
| `Promotion.isBasedOnCustomerGroups` | false                      |
| `Promotion.isBasedOnSourceCodes`    | false                      |
| `PriceAdjustment.getCampaign`       | placeholder campaign       |
| `PriceAdjustment.getCampaignID`     | ID of placeholder campaign |
| `PriceAdjustment.getCouponLineItem` | null                       |
| `PriceAdjustment.isBasedOnCampaign` | true                       |
| `PriceAdjustment.isBasedOnCoupon`   | false                      |

[A/B Testing](https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing.htm)

## Related Links

[Campaigns and Promotions](https://help.salesforce.com/s/articleView?id=cc.b2c_creating_campaigns_and_promotions.htm)

[Promotion Discounts](https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_discounts.htm)

[Qualifying and Discounted Products](https://help.salesforce.com/s/articleView?id=cc.b2c_qualifying_and_discounted_products.htm)

[Implementing Choice of Bonus Product(s) Discount](https://help.salesforce.com/s/articleView?id=cc.b2c_implementing_choice_of_bonus_product_discount.htm)

[Restricting Promotions to Identical Products](https://help.salesforce.com/s/articleView?id=cc.b2c_restricting_promotions_to_identical_products.htm)
