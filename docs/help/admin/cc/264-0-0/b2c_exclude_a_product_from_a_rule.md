---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 139e8b3da2c579d34837d3d6a38fc9bdd836a1341aaa0e9bb6df6ad45296ef8a
title: Exclude a Product from a Rule-Based Categorization Rule Set for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_exclude_a_product_from_a_rule.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_exclude_a_product_from_a_rule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9e2fb3ae277d7b3615bd3d43ee36fb39dc7bf22256310e1fc9c0ec7bdfc5eb8
description: Exclude a product from a B2C Commerce rule set when it matches the rule but doesn't belong in the category.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Exclude a Product from a Rule-Based Categorization Rule Set for B2C Commerce

Exclude a product from a B2C Commerce rule set when it matches the rule but doesn't belong in the category.

1. Click App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Merchant Tools** | **Site** | **Products and Catalogs** | **Catalogs**.
2. Click an ID to go to a catalog.
3. Go to a category and click **Edit**.
4. Open the **Categorization Rules** tab.
    
    The **Categorization Rules** tab appears only on non-production instances that enable rule-based categorization. The tab doesn't appear for root categories.
5. Click **Preview**.
6. From the Rule Preview list, select the product that you want to exclude.
7. Click **Exclude**.
    
    Excluding a product removes it from the category immediately, even if you assigned the product manually. Changing a rule set resets the list of excluded products.
8. (Optional) To restore excluded products to the rule set results:
    1. From the menu in the page title, select **Product Exclusion List**.
    2. Select the products that you want to restore.
    3. Click **Remove**.
        
        The excluded products return to the rule set results on the next run of the rule set or bulk job.
    4. From the menu in the page title, select **Categorization Rules**.
9. Click **Run** to run the rule set.
    
    If a bulk job runs the rule set, review the results after the job finishes. To create a bulk job, see [Create and Schedule a B2C Commerce Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_job.htm&release=264.0.0&type=5 "Create a B2C Commerce job to execute various tasks, and then choose when it runs.").

#### See Also

- [Categorization Rule Sets for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_dynamic_categories.htm&release=264.0.0&type=5 "Rule-based categorization assigns products to specific categories automatically by using rule sets. To create a rule set, use attributes, operators, and values to define the conditions a product must meet to belong to a particular category.")