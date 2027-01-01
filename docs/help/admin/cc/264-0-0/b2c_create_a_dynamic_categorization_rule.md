---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fbf12d73cdfa4f3506ed6b162ae3502c82882bfcf9fe8b91907ded1c7026cdc2
title: Create a Rule-Based Categorization Rule Set for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_create_a_dynamic_categorization_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_create_a_dynamic_categorization_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c75a1e2c30147a718ebd10bb2a08e9290355444c1040fe3485ef205a45dbe08
description: Create a rule set in B2C Commerce to assign products to a category automatically. Each rule set uses attributes, operators, and values to select the products.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Create a Rule-Based Categorization Rule Set for B2C Commerce

Create a rule set in B2C Commerce to assign products to a category automatically. Each rule set uses attributes, operators, and values to select the products.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Click an ID to go to a catalog.
3. Go to a category and click **Edit**.
4. Open the **Categorization Rules** tab.
    
    The **Categorization Rules** tab appears only on non-production instances that enable rule-based categorization. The tab doesn't appear for root categories.
5. Click **New**.
6. Configure the initial parameters for the rule set:
    1. From the **Select Locale** dropdown, select a locale or leave as default.
    2. From the **Select Site Context** dropdown, select the site where you want to assign the product.
    3. To preview and run the rule set, select **Enable rule set**.
    4. Designate the category as either the classification category or primary category for the product assigned by the rule set. Select **Classification category assignment** or **Primary category assignment**. See [Classification vs. Primary Category](https://help.salesforce.com/s/articleView?id=cc.b2c_classification_vs_primary_category.htm&release=264.0.0&type=5 "When assigning a product to a category, the primary and classification categories are used to determine what information appears for the product in the B2C Commerce storefront.").
        
        A product can have only one primary category and one classification category. If multiple rule sets apply and you select either checkbox, the most recent run with that checkbox selected determines the product's primary category or classification category.
7. Add conditions to the rule set:
    
    1. Click **Add Rule**.
    2. Select the attribute for the rule.
    3. To configure rule set logic, select an Operator. For how conditions combine and the condition limits, see [Categorization Rule Sets for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&release=264.0.0&type=5 "Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.").
    4. Set a value related to the attribute that you selected.
    5. To add another rule to the set, click **Add Condition**.
    6. Save your changes.
    
    To add another rule set, click **Add Rule** and repeat these substeps.
8. Preview and run rule sets:
    
    1. To preview the rule set, click **Preview**.
    2. To manually run the rule set, click **Run**. B2C Commerce starts a job that runs the rule set.
    
    If a bulk job runs the rule set, review the results after the job finishes. To create a bulk job, see [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.").
    
    To add new products that fit the criteria to the category, run the rule set or the bulk job again.

#### See Also

- [Categorization Rule Sets for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&release=264.0.0&type=5 "Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.")