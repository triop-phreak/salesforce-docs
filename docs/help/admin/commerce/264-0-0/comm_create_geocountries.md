---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0ccc61f35fae7ce71685d16342fb6f0ae81b73b994905eb83b8256cf4801a09
title: Create Geo Countries for the Manual Salesforce Tax Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_geocountries.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_geocountries.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e197b9629f1688e53f8f5b63644cd122b4d45b9857856265c34e811e5e7991e
description: When you configure the manual Salesforce tax solution for a B2B store, you assign a geo country to a tax rate to specify which country the tax rate applies to. Create a geo country for every country where you want to specify a tax rate. The geo country is the country to which a product is shipped, not from where the order was placed.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Geo Countries for the Manual Salesforce Tax Solution

When you configure the manual Salesforce tax solution for a B2B store, you assign a geo country to a tax rate to specify which country the tax rate applies to. Create a geo country for every country where you want to specify a tax rate. The geo country is the country to which a product is shipped, not from where the order was placed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Before adding a geo country, configure the states, countries, and territories in Setup. See [Let Users Select States, Countries, and Territories from Picklists.](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&language=en_US)

1. From the App Launcher, search for and select **Geo Countries**.
2. Click **New**.
3. Enter the two-letter ISO code for the country. For example, enter FR for France.
    
    For a list of ISO codes, see [Standard Countries and Territories for Address Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_standard_countries.htm&type=5&language=en_US).
4. (Optional) Enter a description, and click **Save**.
    
    ![Add the ISO code and name for the new geo country.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/geocountry.png)