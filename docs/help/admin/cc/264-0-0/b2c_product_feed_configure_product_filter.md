---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac3dd98aed2a45bb5a3cef9a724706f8b645807bc0af8da795a63b717c5a40b
title: Configure Product Filter Rules for the Product Feed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_product_feed_configure_product_filter.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_configure_product_filter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df1886049b6c1bc57821e4d4b6f5f13304ecca50c446978e35bde9d703fb9fea
description: Add include and exclude rules in the Product Filter rule builder to control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure Product Filter Rules for the Product Feed

Add include and exclude rules in the Product Filter rule builder to control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google.

Before you configure product filter rules, set up the product feed integration for your site:

- [Configure Catalog and Order Feeds for Commerce Cloud Einstein Deployment](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_configure_einstein.htm&release=264.0.0&type=5 "Before you can use the OpenAI or Google catalog feed integration, configure Einstein catalog feeds. If your B2C Commerce site already uses Einstein features, you can skip this task.")
- [Meet the Prerequisites](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_prerequisites.htm&release=264.0.0&type=5 "Before configuring a product feed integration, ensure your B2C Commerce site meets the requirements. The channel partner supplies the SFTP credentials that you enter in Business Manager to connect.")
- [Connect to the Channel Partner](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_connect.htm&release=264.0.0&type=5 "Configure the SFTP connection between B2C Commerce and your channel partner (OpenAI or Google) to allow product feed uploads.")

To understand how include and exclude rules combine, see [Product Filter Rules for the Product Feed](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_product_filter.htm&release=264.0.0&type=5 "Product filter rules control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google. A product is included only when it matches an include rule and doesn't match an exclude rule.").

By default, the rule builder includes one include rule with two preloaded conditions—Online = `true` and Searchable = `true`—that match the original feed eligibility behavior. Modify, remove, or add to these defaults to control which products sync to your product feed for OpenAI or Google.

Each site maintains its own independent filter configuration.

A product is included when it matches any include rule and no exclude rule. Rows on one rule must all be true, so add a separate rule for each alternative.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **AI & Social Integrations**, and then select your channel (**OpenAI** or **Google**).
2. Click **Catalog**.
3. Locate the **Product Filter** section.
    
    The Product Filter section shows the active include and exclude rules. New installations show one include rule with the default Online = `true` and Searchable = `true` conditions.
4. (Optional) Modify any existing include rule.
    1. To remove a condition, click the delete icon next to it.
        
        For example, to include offline products, remove the Online = `true` condition.
    2. To change a condition's value, edit the operator or value field.
5. (Optional) To add an include rule, click **Add Include Rule** and configure the first condition.
    
    A new include rule appears with one empty condition row. Each row is one condition: a filter, an operator, and a value.
    
    1. Select a filter type from the dropdown.
        
        Choose from product ID, brand, category, price, inventory, online, searchable, or custom attribute. For the full list of filter types, see [Product Filter Rules for the Product Feed](https://help.salesforce.com/s/articleView?id=cc.b2c_product_feed_product_filter.htm&release=264.0.0&type=5 "Product filter rules control which products from your B2C Commerce catalog sync to your product feed for OpenAI or Google. A product is included only when it matches an include rule and doesn't match an exclude rule.").
    2. Select an operator and enter a value.
        
        Operators vary by filter type. For example, brand supports equals and not equals; price and inventory support comparisons such as greater than or equal to.
6. (Optional) To require a product to match every condition, add more conditions to the same rule.
    
    For example, to include only Nike products priced at $50.00 or more, add a Brand condition with the value `Nike` and a Price condition with the operator `≥` and the value `50.00` on that same rule. Put each category on its own rule. Extra category rows on this rule match only a product in every listed category.
7. (Optional) To include products that match any one of several alternatives, add a separate include rule for each alternative.
    
    For example, add one include rule with a candles category condition, then click **Add Include Rule** again and add a diffusers category condition. A custom attribute such as `c_groupName` works the same way: one value on each rule.
8. (Optional) To remove products that match specific criteria, click **Add Exclude Rule** and configure the exclude conditions.
    
    An exclude match removes the product even when an include rule also matches. For example, to exclude clearance items, add an exclude rule with the custom attribute condition `c_onSale = true`. For either of two categories, add one exclude rule per category.
9. Click **Save**.

B2C Commerce saves your filter rules. The next daily feed sync uses these rules to determine which products to include in the product feed.

After you configure filter rules, control how the products that pass those rules appear in each channel:

- **OpenAI**: To control whether products are discoverable in ChatGPT search, configure the is\_eligible\_search field mapping. See [Map Product Fields for OpenAI](https://help.salesforce.com/s/articleView?id=cc.b2c_openai_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to OpenAI feed fields using the field mapping interface.").
- **Google**: To control where products appear in Google, such as Shopping ads or free listings, configure the included\_destination, excluded\_destination, and pause field mappings. See [Map Product Fields for Google](https://help.salesforce.com/s/articleView?id=cc.b2c_google_feed_mapping.htm&release=264.0.0&type=5 "Configure how B2C Commerce product attributes map to Google feed fields using the field mapping interface.").