---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5331340736f962e982243d1e237c14bb72bf02a3a1b4bc46238962fae9f42c6b
title: Cart Data Limits
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/commerce-cloud/salesforce-commerce/guides/d2c-commerce/b2b-b2c-comm-data-model-cart-limits.md
canonical_url: https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/b2b-b2c-comm-data-model-cart-limits.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e36e1e0c152dd6670e3c813b602b7fb74cc4133ae44f98ae70fb982c698f1ab2
products:
  - B2B Commerce
---
# Cart Data Limits

| Object                            | Limit for B2B                                                             | Store or Org | Notes                                                                                                                                                                                                                                                                                                                      |
| --------------------------------- | ------------------------------------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Total Open Carts                  | No limit                                                                  | N/A          | The number of carts with items.                                                                                                                                                                                                                                                                                            |
| Line Items per Cart               | 2,000 unique items                                                        | N/A          | Most stores limit cart size to 500 line items per order. However, if your B2B or B2C store requires a higher limit, you can enable support for large carts to process up to 2,000 line items per order. See Considerations for Large Carts.                                                                                |
| Carts                             | 100<sup>\*</sup> carts per user                                           | N/A          | 1 active cart + up to 99 secondary carts. A cart is active as long as the customer is still shopping or has not completed the checkout process. Active carts can consume a lot of data. An active cart tracks products added to the cart by their quantity, price, promotions, and the like.                               |
| Tax Items                         | 5 tax items per cart item. Five tax items per cart item price adjustment. | N/A          | A tax item refers to the specific tax that is applied to a product or service in the shopping cart. It is calculated based on various factors such as the type of product, the location of the buyer, and the tax laws of the region. Your business rules can apply up to 5 tax items per cart.                            |
| Shipping Charges                  | 20                                                                        | N/A          | Charges added to the cart to ship the order.                                                                                                                                                                                                                                                                               |
| Wish List Items                   | 500 items                                                                 | N/A          | Items set aside to consider for a future purchase.                                                                                                                                                                                                                                                                         |
| Wish Lists                        | 10 per user                                                               | N/A          | A list of items a buyer sets aside to consider for a future purchase.                                                                                                                                                                                                                                                      |
| Maximum Number of secondary carts | 100 per user                                                              | N/A          | A single user can only have one primary cart at a time and up to 100 secondary carts. Secondary cart limits are applied to each unique user ID per account ID and webstore ID. Because the user ID is the same for all guest users, any guest users on the same account are limited to up to 100 secondary carts in total. |
| Time to Live                      | 30 days                                                                   | N/A          | Time to Live specifies the time limit on an active checkout to prevent users from checking out with outdated information. The default value is 7 days and the maximum value is 30 days.                                                                                                                                    |

**note:** The <sup>\*</sup> denotes a soft limit that can be increased by contacting Salesforce customer support. Limits without the <sup>\*</sup> are hard limits and can't be changed.

**Best Practice**

The items per cart limit is a generous 2,000 items. If you know your buyers never approach this limit, you can lower the limit saving data usage for other objects. Consider the same approach for wish list items and wish lists.

All of the cart and wish list data limits can be managed at lower limits. Monitor cart and wish list data usage and if your buyers consistently stay below the limits, you can lower the limits for some or all of the cart and wish list limits. This saves data allowances for other objects.

If you have cart data requirements that exceed the limits, consider the impact on checkout performance and data storage limits.

- Does the additional data push any related data objects beyond their limits?
- Can you offset a data increase by decreasing data requirements in other store functions?

After you assess the impact of a data increase, if you still want to request an increase, contact Support.
