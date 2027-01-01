---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea2f3c75cb950b2c85074c44cc9e52569d79ccd63994b5b42ba9b113ff6063fd
title: Create Geo States for the Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_geostates.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_geostates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a79bf3619b69abd6fdfa70971befe3dfdc3a36c435d19f468b50f14ae17b9f3
description: When you configure the manual Salesforce tax solution for a B2B store, you assign a geo state to a tax rate to specify which state or province the tax rate applies to. Create a geo state for each state and province that you want to specify a tax rate for. The geo state is the state or province to which a product is shipped, not from where the order was placed.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Geo States for the Manual Salesforce Tax Solution

When you configure the manual Salesforce tax solution for a B2B store, you assign a geo state to a tax rate to specify which state or province the tax rate applies to. Create a geo state for each state and province that you want to specify a tax rate for. The geo state is the state or province to which a product is shipped, not from where the order was placed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before adding a geo state, configure the states, countries, and territories in Setup and create geo countries for your store. See [Let Users Select States, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&language=en_US) and [Create Geo Countries for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_create_geocountries.htm&language=en_US).

1. From the App Launcher, search for and select **Geo States**.
2. Click **New**.
3. Enter the two-character ISO code for the state or province. For example, enter CA for California.
4. Select the geo country that the state or province is in.
5. Enter a description, and click **Save**.
    
    ![Add the ISO code and name for the new geo state.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/tax_geo_state.png)