---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 124dc76dfa7409fde766d67f73872e395f7a4f9f24e77259c0a64bee08d74be8
title: Assign a Tax Policy with the Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_assign_tax_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_assign_tax_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72e1a20b5d93f2984a03e6f72a07e5de0912d89e532513ef116262582c4ca9d
description: When you set up the manual Salesforce tax solution, assign a tax policy to your B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Assign a Tax Policy with the Manual Salesforce Tax Solution

When you set up the manual Salesforce tax solution, assign a tax policy to your B2B store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a B2B store with custom checkout from the Store dropdown.
2. Select **Settings** | **Checkout**, and go to the Taxes tab.
    
    The next steps depend on whether the Cart Calculate API is enabled.
3. If the Cart Calculate API is enabled, perform these steps.
    1. Under Providers, for Manual Salesforce Tax Solution, click **Select Provider**, and save your changes.
        
        If you've already selected Salesforce Tax Solution provider, click **Change Provider** and change your selection to Manual Salesforce Tax Solution.
    2. For Tax Type, click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_pencilicon.png), and select Gross.
    3. For Tax Policy ID, click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_pencilicon.png), and select a tax policy for the store.
    4. Save your changes.
4. If the Cart Calculate API is disabled, perform these steps.
    1. Under Integration, click ![dropdown](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_dropdown_icon.png), and then select **Link Integration**.
    2. Select **Standard Tax, Salesforce Service**, and click **Next**.
    3. Confirm your changes.
    4. To use a third-party service, click **Get App from AppExchange**. Download the tax calculation service, and follow the instructions on the AppExchange package.
        
        Check AppExchange listings carefully to make sure that the package supports B2B stores.
    5. Go to the Taxes tab again, and expand **Tax Policy**.
    6. Click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_pencilicon.png), and select the tax policy for the store.
    7. Save your changes.

Configure tax rates and tax treatments and assign them to the store’s tax policy.

#### See Also

- [Enable and Disable the Cart Calculate API for a Webstore](https://developer.salesforce.com/docs/commerce/salesforce-commerce/guide/cart-calculate-api.html#enable-and-disable-the-cart-calculate-api-for-a-webstore)