---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 639941c5bd5e741549e8c678d1f7dba7c9cc37ee113aa59bf92066886879a6c6
title: Add a B2B Store to an Existing Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_create_store_on_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_create_store_on_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8c18dbf39e889b296578329f1fdf27452f674d54cccc4b914384364d8f3da3f
description: Reuse your Exprerience Cloud site’s domain, settings, branding, and styling to maintain a consistent look and feel. The site template, pages, components, and navigation stay the same. After you add the store, you can design your commerce experience using your commerce pages and components.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Add a B2B Store to an Existing Experience Cloud Site

Reuse your Exprerience Cloud site’s domain, settings, branding, and styling to maintain a consistent look and feel. The site template, pages, components, and navigation stay the same. After you add the store, you can design your commerce experience using your commerce pages and components.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

You can add a B2B store to an existing site using these templates. You can’t add a store to a custom template.

 
| B2B | D2C |
| --- | --- |
| B2B (Aura) | D2C (LWR) |
| B2B (LWR) | Pay Now (LWR) |
| B2B Reorder Portal (LWR) |   |
| CPT (Aura) |   |
| Starter (Aura) |   |
| Pay Now (LWR) |   |

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png) at the top of the page, and then select **Setup**.
2. In the Quick Find box, enter and select **Stores**.
3. Click **Create a Store on Existing Site**.
4. Create a B2B store.
    
    Your options depend on which licenses you have.
5. Enter a name for your store, and click **Next**.
    
    When naming your store:
    
    - Don’t include an apostrophe in the store name.
    - If you’re creating more than one store, differentiate the beginning of each store name by business unit, region, and so on.
    - Keep it short. Names are truncated in the global header dropdown menu. Users can see up to 32 characters.
6. Select the site where you want to create the store.
    
    If a site already has a store, it’s not included in the list.
7. Click **Create Store**.
    
    When you add a store to an existing site, the store defaults for buyer group, catalog, category, price book, and entitlement policy aren’t created for you.
8. From the new store’s home page, click the **Experience Builder** tile.
9. (Optional) Add the standard commerce pages that you want to use in your storefront.
    1. From the Pages dropdown menu, select **New Page** | **Standard Page**.
    2. To add, for example **Checkout**, click the page, and then click **Next**.
    3. Enter a name and API name for the page.
    4. Click **Create**.
    5. Repeat these steps for other standard pages that you want to use, for example, Commerce Storefront, My Lists, Order Confirmation, and Quick Order.
10. (Optional) Add the Cart object page.
    1. From the Pages dropdown menu, select **New Page** | **Object Pages**.
    2. Click **Cart**, and then click **Create**.
    3. In the message about the new object pages, click **Create**.
    4. From the Pages dropdown, select **Cart Detail**.
    5. Optionally, delete the generic components on the page and add the Cart, Cart Totals, and Checkout button components.
11. (Optional) Add the Category object page.
    1. From the Pages dropdown menu, select **New Page** | **Object Pages**.
    2. Click **Category**, and then click **Create**.
    3. In the message about the new object pages, click **Create**.
    4. From the Pages dropdown, select **Category Detail**.
    5. Optionally, delete the generic components from the page and add the Results Layout component.
12. (Optional) Add the Product object page.
    1. From the Pages dropdown menu, select **New Page** | **Object Pages**.
    2. Click **Product**, and then click **Create**.
    3. In the message about the new object pages, click **Create**.
    4. From the Pages dropdown, select **Product Detail**.
    5. Optionally, delete the generic components from the page and add the Product Detail Card and Product Attachment components.
13. (Optional) Set up the store to use categories as the default navigation.
    1. Click the gear icon and select **Settings** | **Navigation**.
    2. From the Default Navigation dropdown, select **Edit**.
    3. Click **Add Menu Item**.
    4. From the Type dropdown, select **Data Source**.
    5. From the Data Source dropdown, select **Storefront Categories**.
    6. Select **Publicly available**.
14. For D2C stores, to associate the site with the store, republish the site.

#### See Also

- [B2B Store Setup Considerations](https://help.salesforce.com/s/articleView?id=commerce.comm_store_setup_considerations.htm&release=264.0.0&type=5 "The Commerce Setup Assistant and the Store Setup Assistant work together to create a guided path for store creation. This path is simplified to get you up and selling as fast as possible. However, you can customize a store for your specific needs by configuring locales, languages, and currencies. If you haven’t configured these before creating your store, only the default options configured for your Salesforce org show. You can update these values after creating your store.")