---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a979c98cd807ce8441263f9dc53d89cc4ed8e1afe20acab1417a5cc281d6d29
title: Create Multiple Shipping Profiles for a B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_multiple_shipping_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_multiple_shipping_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f5f5fa9830498233b1df2cbf4b340acfb3397f627f1d51ef68f8b3650768079
description: Create multiple shipping profiles to categorize products. After you set up the shipping profiles, you can define shipping rules based on different zones for each profile. Assign rates based on order value or delivery group weight to meet your store's specific needs. For example, Emma owns a home decor store with a wide range of products. She creates different shipping profiles based on shipping zones and rates. One profile is for light items like wall art and candles, with affordable rates. Another profile is for heavy items like sofas and dining tables, with higher rates to cover professional delivery. By doing this, Emma can manage shipping costs more efficiently.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Create Multiple Shipping Profiles for a B2B Store

Create multiple shipping profiles to categorize products. After you set up the shipping profiles, you can define shipping rules based on different zones for each profile. Assign rates based on order value or delivery group weight to meet your store's specific needs. For example, Emma owns a home decor store with a wide range of products. She creates different shipping profiles based on shipping zones and rates. One profile is for light items like wall art and candles, with affordable rates. Another profile is for heavy items like sofas and dining tables, with higher rates to cover professional delivery. By doing this, Emma can manage shipping costs more efficiently.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. In the navigation sidebar, select a store from the Store dropdown.
2. Select **Settings** | **Checkout**.
3. Click **Shipping**.
4. Click **Add New Profile**. (Optional) Enter the profile name to match your requirements.
5. Click **Save**.
    
    ![Create custom shipping profile](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_MSP_with_profile_created.png)
6. To add products to the custom shipping profile:
    1. Click **Assign** and select the products.
    2. Click **Next**.
7. Set the shipping zone and shipping rates for the profile. For information about zones and rates, go to [Manage Shipping Zones and Rates for a B2B Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&release=264.0.0&type=5 "Organize countries with similar shipping costs into shipping zones. A zone can include countries with different currencies. For each zone, you can set shipping rates based on the monetary value of the order or by weight.")

Return to the Shipping page to see the custom profile you created.

#### See Also

- [Manage Shipping Zones and Rates for a B2B or D2C Store](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_shipping.htm&language=en_US)