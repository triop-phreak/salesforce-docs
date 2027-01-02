---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c11c4967ba51bc1cf5af7084922cead969f3369aca5431add8908a1a37e21a21
title: Commerce Einstein Activity Tracking API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-activity-tracking-api.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-activity-tracking-api.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2f7843e54cbee186d7c92cd25dd6e72e62984cc63b47d5ab35882778f01d8d6
products:
  - B2B Commerce
---
# Commerce Einstein Activity Tracking API

Commerce Einstein product recommendations require activity tracking data. For example, tracking the viewProduct activity provides insight into top-viewed products. The Activity Tracking API provides access to these activities for use in recommendations.

The [Commerce Einstein Recommendation Validator](https://chrome.google.com/webstore/detail/commerce-cloud-recommenda/dobmbolmcejainkefklnpkjbaibgjihn?hl=en-US) extension helps with preliminary validation when integrating Commerce Einstein Activity Tracking on Salesforce production instances. This extension is available only for the Google Chrome browser. You can search for and install the B2C Commerce Recommendation Validator extension from the Chrome Web Store.

## View Product Activity

Trigger the viewProduct activity when a shopper views a Product Detail page. Don’t fire if a product is displayed via a recommendation, search result, or any other means.

**note:** If you replace the Product Detail Purchase Options component with a custom component, implement the viewProduct activity to ensure that Commerce Einstein Recommendations use cases generate results based on shopper or buyer view behavior.

Parameters

- product—The product that the customer viewed. An object with an 18-character product ID.
- sku—(Optional) A unique stock keeping unit identifier for the product.

Example usage

```nolang
trackViewProduct({ id: '01t000000000000001', sku: 'sku123' });
```

## View Recommendations Activity

Trigger the viewReco activity when a recommendation is displayed to the customer. Implement this activity when building a custom Commerce Einstein recommendations component.

**note:** If you calculate a recommendation but don’t show it to the customer—for example, it doesn’t have as many results as you like—don’t fire this activity.

Parameters

- recommenderName—The name of the recommender.
- recoUUID—A string representing the unique ID for this recommendation response.
- products—The products displayed to the customer. A list of one or more 18-character product IDs.
- sku—(Optional) A unique stock keeping unit identifier for the product.

Example usage

```nolang
trackViewReco(
 'similar-products',
 '123-456',
 [{ id: '01t000000000000001', sku: 'sku123' }, { id: '01t000000000000002', sku: 'sku456' }]
);

```

## Click Recommendations Activity

Trigger the clickReco activity when a recommended product is clicked and the customer is taken to the product detail page. Implement this activity when building a custom Commerce Einstein recommendations component.

Parameters

- recommenderName—The name of the recommender.
- recoUUID—A string representing the unique ID for this recommendation response.
- product—The product that the customer clicked. An object with an 18-character product ID.
- sku—(Optional) A unique stock keeping unit identifier for the product.

Example usage

```nolang
trackClickReco('similar-products', '123-456', { id: '01t000000000000001', sku: 'sku123' });
```

## Add To Cart Activity

Trigger the addToCart activity when a shopper adds a product to the cart.

**note:** If you replace the Product Detail Purchase Options component with a custom component, implement the addToCart activity to ensure that Commerce Einstein Recommendations use cases generate results based on shopper or buyer view behavior.

Parameters

- product—The product that the customer adds to cart. An object with an 18-character product ID.
- sku—(Optional) A unique stock keeping unit identifier for the product.
- quantity—(Optional) The total number of this item in the cart.
- price—(Optional) The price of each individual unit of this product.
- originalPrice—(Optional) The original price of each individual unit of this product.

Example usage

```nolang
trackAddProductToCart({ id: '01t000000000000001', sku: 'sku123', quantity: 2, price: '9.99', originalPrice: '10.99' });
```

**See Also**

- [Commerce Einstein APIs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-einstein-apis.md)
- [Prepare Commerce Einstein to Use Custom Components](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-prepare-einstein-custom-comps.md)
- [Create a Custom Recommendations Component for B2C Stores Using Commerce Einstein APIs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-b2c-cust-ein-reco-comp.md)
- [Create a Custom Recommendations Component for B2B Stores Using Commerce Einstein APIs](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-create-b2b-cust-ein-reco-comp.md)
