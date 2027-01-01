---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9899977ec3d488e89a5683223e4472b7ea8356d3d38dd2b3119bdb4eae595b7
title: Configure a B2C Commerce Einstein Recommender for Product Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_recommender_config_product_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_config_product_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ace2710a166679d30d09c96a91ea6318e2e52bb75b4065aef64244ba1039541
description: Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure a B2C Commerce Einstein Recommender for Product Recommendations

Create a B2C Commerce Einstein recommender in Einstein Configurator, choose its type and strategies, and add optional rules.

Before configuring a recommender for product recommendations, make sure that an administrator has configured catalog and order feeds for your site. These feeds provide Einstein Configurator with necessary information for configuring the recommenders. Also make sure that the administrator sets up an account for you to use the Einstein Configurator tool.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In a web browser, log in to the [Einstein Configurator](https://configurator.cquotient.com/) by using the credentials that your administrator gave you.
2. In the header, select your site.
3. Click the **Site Recommendations** tab.
4. Click **New Recommender**.
    
    The Create New Recommender dialog opens.
5. Under **Choose a Recommender type**, select a recommender type.
    
    For help choosing a type, see [B2C Commerce Einstein Recommender Types](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_types.htm&release=264.0.0&type=5 "B2C Commerce Einstein has five recommender types. Each type determines whether the recommender needs an anchor, and which strategies you can use.").
6. For **Recommender Name**, enter the name of the recommender.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note Make the recommender name unique for the site. The name can contain letters, the hyphen (-) character, and the underscore (\_) character. The name can't exceed 100 characters.
    
    You can't change the recommender name after you save it. The recommender name appears in other locations, such as the Content Slot recommender and Einstein Dashboard reporting. Include the name of the page where you plan to apply the recommender in the recommender name.
7. Click **OK**.
    
    The Create New Recommender dialog closes, and the Recommender Configuration page opens.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note The new recommender isn't saved. It's saved later in this procedure when you click **Save**.
8. (Optional) In the **General** tab:
    1. Select an upper limit on the number of recommendations in the **Maximum number of recommendations** field.
    2. In the **Description of the Recommender** field, enter a description.
        
        In Business Manager, this description appears in parentheses after the recommender name in the **Recommender** dropdown menu on a content slot configuration. When the description is different from the name, the menu shows both, such as home-pdp (Product detail page). When the description is the same as the name, the menu shows only the name.
    3. Select **Don't recommend products purchased by the customer in the**, and then select **Last 7 Days**, **Last 30 Days**, **Last 60 Days**, or **Last 90 Days**.
        
        Use this option to set how long a recommender waits before recommending previously purchased products. The default is **Last 30 Days**.
    4. In the **Pinned Products** field, select up to two products.
        
        Pinned products always appear as top results for the recommender.
    5. Select an entity type of either **Variation Master** or **Variation Group**.
        
        You use the **Entity Type** setting when the product catalog contains variation groups. Use the setting to serve recommendations at the base product or variation group level.
9. (Optional) Click the **Strategies** tab.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note This tab isn't available for all recommenders.
    
    To reorder strategies, use the up and down arrow icons in each strategy row.
    
    The **Strategies** tab shows a table where each row is a single strategy. The highest-priority strategy appears in the top row, the second-highest strategy, if any, appears in the second row, and so on.
10. (Optional) To add a strategy, click **Add Strategy**.
    
    A strategy row appears at the bottom of the table.
11. If you added a strategy, select it in the **Strategy Name** field.
12. (Optional) To delete a strategy, click **Delete Strategy** on its row.
13. (Optional) Click the **Rules** tab.
    
    Recommender rules control which products appear to shoppers.
14. (Optional) Click **Add Rule**.
    
    A new row appears in the rules table. Select the action, field, and field values.
15. To save the configuration, click **Save** in the upper-right corner of the page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If you click **Cancel** or leave the configuration page, Einstein Configurator discards your changes.

#### See Also

- [B2C Commerce Einstein Recommender Strategies](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_strategies.htm&release=264.0.0&type=5 "Strategies are the algorithms that generate a recommender's list of product IDs. Choose up to three, in priority order, so each one backfills the one before it.")
- [Add Rules to a B2C Commerce Einstein Recommender](https://help.salesforce.com/s/articleView?id=cc.b2c_recommender_create_apply_rules.htm&release=264.0.0&type=5 "Add a rule to a B2C Commerce Einstein recommender in Einstein Configurator to show, hide, promote, or demote products.")
- [Preview Recommender Output in B2C Commerce Einstein](https://help.salesforce.com/s/articleView?id=cc.b2c_preview_recommender_output.htm&release=264.0.0&type=5 "Preview the products that a B2C Commerce Einstein recommender returns for the anchors you specify.")