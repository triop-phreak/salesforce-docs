---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a23d18177ff380d3058e7838b666c286942d72a35c649a0a84951cf0d89a51dc
title: Configure Basket Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_basket_preferences.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_basket_preferences.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0313ba2617dd4386f600922b99d818b03c16890f7ec8876db073a5f13b186af
description: Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Basket Preferences

Configurable basket settings include persistence across B2C Commerce shopper sessions, the treatment of duplicate product line items, and the maximum number of product line items per basket. These preferences are site-specific, and a customized storefront doesn’t necessarily evaluate them.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

**Configure Basket Settings**

Configurable basket settings alter:

- The behavior of the [dw.order.BasketMgr.getCurrentBasket()](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_order_BasketMgr.html#dw_order_BasketMgr_getCurrentBasket_DetailAnchor) and [dw.order.BasketMgr.getStoredBasket()](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_order_BasketMgr.html#dw_order_BasketMgr_getStoredBasket_DetailAnchor) methods
- The treatment of duplicate product line items
- The maximum number of product line items per basket

To set basket behavior preferences for the current site, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **site** | **Site Preferences** | **Basket Preferences**.

## Basket Persistence Across Storefront Sessions

Configure site-specific basket settings that control shopper session persistence. These preferences directly influence the behavior of BasketMgr methods, and define how cookies maintain basket state across sessions.

Two key identifiers influence basket retrieval:

- dwsid (Session ID): A transient cookie that tracks the current browser session. When dwsid changes (for example, because the session expires), B2C Commerce relies on the anonymous cookie for persistence.
- dwanonymous (Anonymous ID Cookie): A persistent cookie used to associate an unregistered (guest) shopper with a unique, saved basket across multiple visits, regardless of dwsid changes. The presence of this cookie determines persistence for guest shoppers.

## Basket Persistence Settings

The following settings control how long baskets are stored:

- Basket Persistence: Defines the conditions under which B2C Commerce automatically looks up and restores a saved basket by using BasketMgr.getCurrentBasket() when a customer begins a new session. This setting is relevant only if the basket to be returned is still within its configured basket lifetime. This setting isn't relevant for Shopper Commerce API (SCAPI)/OCAPI.
- Basket Lifetimes: Defines how long a saved basket remains available in the system before it becomes unavailable with BasketMgr.getCurrentBasket().

   
| Basket Persistence | BasketExpirationType IMPEX Preference value (relates to the [IMPEX preferences schema](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/xsd/preferences.xsd) and the attribute preference-id=BasketExpirationType) | getCurrentBasket() Behavior | Description |
| --- | --- | --- | --- |
| Baskets Not Persistent | Session | Baskets exist only during the storefront session, and this method returns only baskets created in the current session. | When a session ends, the basket is not saved. Every session begins with an empty basket. |
| Baskets Persistent for Authenticated Customers Only | Authenticated | An existing basket from a previous session is returned only for registered shoppers who are logged into the new session. | When a registered shopper’s session ends, the current basket is cleared but its contents are saved. If that shopper opens a new session and logs in within the basket lifetime for registered customers, the saved basket is restored. If the shopper started a new basket before logging in, the saved basket is available via [BasketMgr.getStoredBasket()](https://salesforcecommercecloud.github.io/b2c-dev-doc/docs/current/scriptapi/html/index.html?target=class_dw_order_BasketMgr.html#dw_order_BasketMgr_getStoredBasket_DetailAnchor). |
| Baskets Persistent for Registered Customers Only | Customer | An existing basket is returned for registered shoppers. If the registered shopper isn't logged in to the session, and the shopper is identified only by the dwanonymous cookie, B2C Commerce clears personal data when you use this method. | When a registered shopper’s session ends, the current basket is cleared but its contents are saved. If the system recognizes that shopper in a new session within the basket lifetime for registered shoppers, the saved basket is restored. If the shopper started a new basket before being recognized, the saved basket is available via API calls. |
| Baskets Persistent for All Customers | Time | For both registered and guest shoppers, an existing basket is returned. However, if the existing basket was created in a previous visit, and the current user is only a guest (identified solely by the dwanonymous cookie), B2C Commerce clears personal data when you use this method. | When any customer’s session ends, the current basket is cleared but its contents are saved. If that customer opens a new session within the basket lifetime for the appropriate customer type, the saved basket contents are restored. |

## Basket Retention Settings

To configure the behavior of B2C Commerce baskets when user sessions start and end, use the persistence and lifetime settings.

Define different lifetimes for registered and unregistered (guest) customers in the **Basket Lifetime for Registered Customers (minutes)** and **Basket Lifetime for Unregistered Customers (minutes)** fields. To restore a lifetime value, click **Reset to Default** for registered customers or **Reset to Maximum** for unregistered customers. The following rules apply to basket lifetimes:

- A basket’s lifetime is measured from the time of its last change.
- The default lifetime for registered customers is 240 minutes (four hours).
- We recommend a lifetime between 20,160 minutes (14 days) and 43,200 minutes (30 days), unless you have a specific use case for a different length. The Maximum Basket Lifetime API quota of 525,600 minutes (365 days) applies to the lifetime for registered customers. For information on API quotas, see the API documentation.
- The maximum lifetime for unregistered customers is the smaller of 43,200 minutes (30 days) or the lifetime for registered customers.
- If you don’t specify a lifetime for unregistered customers, it defaults to the maximum lifetime.

## Behavior When Adding a Duplicate Product to a Basket

The **Add Product to Basket Behavior** setting controls the behavior when a customer tries to add a product that’s identical to one in their basket. B2C Commerce compares products by using these rules:

- If the preference is Increment Quantity, then products are duplicates if they have the same SKU, product list item ID, and inventory list ID. For this comparison, a null list ID only matches another null list ID. For example, a product that isn’t on an inventory list can only match another product that isn’t on an inventory list.
- If the preference is Disallow Repeats, then products are duplicates if they have the same SKU.
- If the preference is Allow Repeats, then adding a product doesn’t affect any existing product line items.
- Option products are always added to a new product line item, regardless of the preference setting.
- Product bundles that contain base products are always added to a new product line item, regardless of the preference setting.
- If an attribute changes on a product that’s in the basket, B2C Commerce doesn't repeat the duplicate check.

 
| Add Product to Basket Behavior | Description |
| --- | --- |
| Disallow Repeats | Ignore the request. |
| Increment Quantity | Add to the quantity of the existing product line item. |
| Allow Repeats | Add another product line item for the same product. This setting is the default. |

## Maximum Product Line Items Per Basket

To limit the number of product line items allowed in a B2C Commerce basket, enter a value in the **Max Number of Product Line Items** field. Attempting to add product line items beyond this limit returns an error. The limit considers only the number of lines, not their quantities. The default value is 200.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The limit applies only to independent products. Dependent products that can’t be purchased alone, such as shipping charges, options, and bonus items, don’t count toward it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The Product Line Items per Basket object quota has a soft limit of 200 product line items per basket, which the system logs, and a hard limit of 400, which returns an error. The quota includes both independent and dependent product line items. For information on object quotas, see the API documentation.

## Global Constraints

The following rules always apply, regardless of the settings.

- When an unregistered shopper creates a basket, B2C Commerce maintains its association by using the dwanonymous cookie, which stores the shopper's unique ID. This cookie lets B2C Commerce get the basket even if the transient session ID (dwsid) changes or expires.
- When a customer creates a basket, and then registers or logs in, that basket remains in the session and ownership of it transfers to the customer.
- When a customer logs out, the current basket is cleared from the session, even if it's also saved.
- When a basket's lifetime expires, the basket is no longer accessible and can't be recreated.
- If you don't update a basket's payment information for seven days, B2C Commerce deletes that information.
- A basket that doesn't belong to a registered customer never persists for longer than 365 days after the shopper last interacts with the basket.

## Temporary Basket

For information about creating temporary baskets, see [Temporary Baskets in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_temporary_baskets_in_b2c_commerce.htm&release=264.0.0&type=5 "A temporary basket calculates totals, promotions, and availability for a purchase without affecting the shopper’s regular storefront basket. Learn what temporary baskets are, how they differ from shopper baskets, and when to use them.").

#### See Also

- [Temporary Baskets in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_temporary_baskets_in_b2c_commerce.htm&release=264.0.0&type=5 "A temporary basket calculates totals, promotions, and availability for a purchase without affecting the shopper’s regular storefront basket. Learn what temporary baskets are, how they differ from shopper baskets, and when to use them.")