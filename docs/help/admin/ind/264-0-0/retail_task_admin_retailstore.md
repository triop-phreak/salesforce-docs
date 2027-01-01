---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d43f9e37bb18372743a79bdfc6145002dc62e8dfa1e42c26c046f7664a009028
title: Create a Retail Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/retail_task_admin_retailstore.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_retailstore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d861492efc86dd5037c6373332157bd46bb03bb8802d2ceeffbb2bf4d91d9c3
description: A store is a place of business open to the public whose primary purpose is to sell retail goods or services onsite. This definition includes showrooms, kiosks, pop-ups, and other temporary locations. The store can be leased, owned, and operated by you or through an affiliate. Create retail store records for store locations. You can then create visits for the stores and assign them to field reps. All store-related visit and order records are available on the store’s related list.
products:
  - Consumer Goods
release: "264"
---
# Create a Retail Store

A store is a place of business open to the public whose primary purpose is to sell retail goods or services onsite. This definition includes showrooms, kiosks, pop-ups, and other temporary locations. The store can be leased, owned, and operated by you or through an affiliate. Create retail store records for store locations. You can then create visits for the stores and assign them to field reps. All store-related visit and order records are available on the store’s related list.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)

Note A store is a place of business open to the public whose primary purpose is to sell retail goods or services onsite. This definition includes showrooms, kiosks, pop-ups, and other temporary locations. The store can be leased, owned, and operated by you or through an affiliate.

1. From the App Launcher, find and open **Retail Stores**, and then click **New**.
2. Enter a name for the store.
3. (Optional) Create a location or search for an existing location.
4. Add the store address.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_user-264-0-0-production-enus/c8918d09-ee7d-44b4-96bc-a8b9cd3faea6/images/icon_note.png)
    
    Note This address appears in the field rep’s visit list. And the address gives the location coordinates on Salesforce Maps.
5. Create a location or search for an existing location.
6. Select one of these store types.
    
    - **Regular Store**: Any standard retail store
    - **Flagship Store**: The primary store of a chain
    - **Virtual Store**: An online retail website
    - **Van Store**: Food truck or delivery business
7. Set a priority of high, medium, or low for a store to manage your operations and clientele better.
8. (Optional) Complete these fields.
    
    - **Operating Hours**: Select the operating hours for the store. You can also create operating hours by selecting **Operating Hours** in the App Launcher.
    - **Preferred Visit Hours**: Select the preferred time to visit the store. You can also create a preferred time by selecting **Operating Hours** in the App Launcher.
    - **Delivery Method**: Select a preferred delivery method such as a pickup truck or a van. You can customize the picklist values based on your business requirements.
    - **Payment Method**: Select the preferred mode of payment such as cash, credit, or check. You can customize the picklist values based on your business requirements.
    - **Delivery Frequency Type**: Select if you want to deliver products to the store daily, weekly, or monthly.
    - **Delivery Frequency**: Based on your selection of **Delivery Frequency Type**, enter the number of times you want to deliver products to the store.
9. Select the account that the store is associated with.
10. Select a store group, which is required to create a [Retail Store KPI](https://help.salesforce.com/s/articleView?id=ind.retail_task_admin_storekpi.htm&release=264.0.0&type=5 "Create Retail Store KPIs (RSKPIs) to define targets for assessment indicator definitions. Also, associate an assessment indicator definition to a store group and to a product, a promotion, a planogram, or a custom object.").
11. Select a primary store contact person.
12. Save your changes.