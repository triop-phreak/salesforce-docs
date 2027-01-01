---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 867fda13c80095067197cdc4c4fbe1b8a1695e5df9b598b42ccadf465fc07230
title: Create a Boost or Bury Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_boost_and_bury_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_boost_and_bury_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d064139c105ff63c33ae97840d86681800524a8302c8980dac6d59c9b60cd2e
description: Create a rule that boosts or buries products in your B2C Commerce storefront based on a search term, a category, or site-wide context.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Boost or Bury Rule

Create a rule that boosts or buries products in your B2C Commerce storefront based on a search term, a category, or site-wide context.

- Prepare your B2C site to create boost and bury rules in Visual Merchandising. See [Prepare Attributes for Boost and Bury Rules](https://help.salesforce.com/s/articleView?id=cc.b2c_enable_boost_and_bury.htm&release=264.0.0&type=5 "Boost and bury rules in Visual Merchandising use attributes that you prepare on your B2C Commerce site.").
- To use Active Data attributes, Availability attributes, or schedule a rule, turn on the matching feature switches. See [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5 "Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic."). If the appropriate attributes don't appear when you configure the rule conditions, check that the related feature switches are on, that you added the attributes in **Preferences**, and that you rebuilt the index.

1. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Visual Merchandising**.
2. Open the search or category context where you want to apply the rule.
3. Click **New Rule**.
4. Enter a rule name.
5. Configure the rule conditions, such as product types, product attributes or IDs, Active Data attributes, Availability attributes, and qualifiers.
    
    Enter up to 10 conditions per rule. If you have multiple attributes with the same attribute ID, you can boost only one of the attributes. For site-wide behavior, leave qualifiers blank.
    
    To bury products that are out of stock, add an availability condition, and then select **Bury** in the next step. There's no preset out-of-stock condition. To bury products that shoppers can't buy, add the condition **Orderable** equals `false`. To bury products with no available stock, add the condition **ATS** less than `1`. For how these conditions differ, see [Example: Bury Out-of-Stock Products](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5).
6. For Action Type, select **Boost** or **Bury**, and then set a value from 1 through 100.
    
    The value determines how aggressively the product moves in search results relative to other products. A higher value has a stronger influence, while a lower value applies more subtle adjustments. For more information, see [Boost and Bury Rules for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_boost_and_bury_rules.htm&release=264.0.0&type=5 "Boost and bury rules influence product ranking in search keyword and category results while preserving standard relevance and sorting logic.").
7. To apply the rule only during a set time window, enter a schedule.
    
    Times use your site time zone. Leave the fields blank for a rule that always applies. The Schedule section appears only when **Enable Boost and Bury Rule Scheduling** is turned on.
8. To save the rule, click **Apply Rule**.
    
    The Visual Merchandising preview updates to show the ranking impact for matching products.