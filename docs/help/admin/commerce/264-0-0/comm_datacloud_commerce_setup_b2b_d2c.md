---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 97247471c6f479c563f78831a5538312605bc5ee32459b7bd181c2d1925dab63
title: Set Up Data 360 for B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_datacloud_commerce_setup_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6477befb88678c37acb03d86f8b8a34b0d7cd0aa0c307edef16f74dbb93b1263
description: Integrate B2B Commerce with Data 360 to gain key business insights and unlock valuable analytics, personalization and automation capabilities for your store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Set Up Data 360 for B2B Commerce

Integrate B2B Commerce with Data 360 to gain key business insights and unlock valuable analytics, personalization and automation capabilities for your store.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

1. At the top of the page, click ![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_setup_icon_no_border.png), and then select **Setup**.
2. To add customer engagement data from your active stores to the dashboards, connect your web and mobile apps to Data 360.
    1. In the Quick Find box, enter Digital Experiences, and select **All Sites**.
    2. Select a site, and click **Builder**.
    3. In the website builder, click **Settings** and select **Integrations**.
    4. On the Data 360 card, select **Add to Site**.
    5. Turn on **Share site data with Data Cloud**.
    6. Select a data space and save your changes.
        
        If you've assigned your store to a data space under Commerce Setup Assistant, only that data space is available. The data space selected in Experience Builder and the data space selected under Commerce Setup Assistant must be the same.
        
        The integration process can take up to 60 minutes. You receive an email for confirmation when the setup is complete.
    7. When you receive your confirmation email, publish your site.
    8. If you're adding web and mobile app engagement data to your existing Intelligence Analytics setup, go to the Data 360 for Commerce Setup page. In the Install Intelligence Analytics step, click **Update**.
        
        Connecting web and mobile app engagement data to your existing Intelligence Analytics setup overrides customizations to your dashboards. You can reapply the customizations after completing this step.
3. From Setup, in the Quick Find box, find and select **Commerce Setup Assistant**.
4. On the Salesforce Commerce Setup tile, click **Get Started**.
5. On the Basic Setup tab, expand **Features**, and turn on **Commerce and Order Management**.
6. Click **Home** to return to the Commerce Setup Assistant home page.
7. On the Set Up Data 360 for Commerce tile, click **Get Started**.
8. In the Data 360 Prerequisites section, next to Set Up Data 360 Connections, click **Set Up**.
    
    ![Screenshot of the Data 360 page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_datacloudone_datacloudprereq.png)
    
    If you have an Enterprise or Unlimited edition, this step begins automatically. Click **Complete Setup** to finish the process.
    
    These permission sets are assigned to the currently logged in user: Data 360 Admin, Commerce Intelligence Admin, and Einstein Analytics Admin. With these permissions, you can create data streams and access Data 360 for Commerce features. Setup also configures Data 360 and connects it to Commerce.
9. (Optional) To add inventory data to the dashboards, install the Omnichannel Inventory connector for Data 360 and for the data space assigned to your store. The Omnichannel Inventory dashboard is supported only on the home org.
    
    This step imports your Omnichannel Inventory data into
    
    Data 360
    
    and creates the necessary data streams and relationships between data model objects.
    
    Connecting inventory data to your existing Intelligence Analytics setup overrides customizations to your dashboards. Reapply the customizations after completing the setup.
    
    1. From Setup, in the Quick Find box, find and select **Omnichannel Inventory**.
    2. Click **Connect**.
    3. Select the data space from the drop down list and then click **Connect**.
        
        The data space selected in Omnichannel Inventory and the data space selected under Commerce Setup Assistant must be the same.
    4. From Setup, in the Quick Find box, find and select **Data Kits**.
    5. Click **Salesforce Omnichannel Inventory**.
    6. Click **Data Kit Deploy**.
        
        ![Screenshot of the Deploy screen](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_datacloudone_omnichannelinventory_datakitdeploy.png)
    7. Select the data space from the drop down list, enter the Org Id, and then click **Deploy**.
10. Under Data Spaces, assign stores to data spaces.
    
    If you're using Marketing Cloud for B2B to send automated emails to your customers, assign the store to the same data space that Marketing Cloud uses.
    
    1. Select a data space and click **Assign**.
        
        If you've already assigned a data space to your store from Experience Builder, then only that data space is available for selection under Commerce Setup Assistant.
    2. Select the store you want to assign to the data space from the drop down menu, and then click **Save**.
        
        Once you assign a store to a data space, you can't unassign it.
        
        ![Screenshot of assign stores to the data space window](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_datacloudone_assigndataspaces.png)
        
        If you're using a companion org, and you don't see any data spaces listed, share data spaces with the companion org fro the home org. You must have at least one data space shared with your companion org to use Data 360 on that org.
        
        Some tasks under Features must be configured individually for each data space.
        
        ![Screenshot of the Features section](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/comm_datacloudone_features.png)
11. Under Features, select a data space and click **Deploy** to deploy data bundles.
12. Next to the Install Intelligence Analytics step, click **Install**.
    
    The installation takes several minutes. To view the status, refresh the page. When the installation is complete, click **View Intelligence Analytics** to access the Intelligence Analytics dashboards.
13. Turn on site conversion rate.
    
    You can then view the site conversion rate insights and the Search Intelligence dashboard on the Insights Overview page. You must have customer consent to collect information for this dashboard. See [Capture Engagement Events from Experience Cloud Using Data Cloud](https://developer.salesforce.com/blogs/2024/08/capture-engagement-events-from-experience-cloud-using-data-cloud).
14. (Optional) If you have buyer groups based on Data 360 segments and want to create targeted content on your storefront, complete the steps to enable Commerce Personalization.
    
    1. Under Features, enable **Commerce Personalization**.
    2. In the App Launcher, find and select Data 360.
    3. In the Data Model tab, find and select the Sales Order data model object.
    4. Click **Relationships**.
    5. Check whether a relationship exists within these details: **Sales Order** as the object, **Bill to Account** as the field,**N:1**as the cardinality, **Individual** as the related object, and **Primary Account** as the related field. If not, edit and add a relationship with these details.
        
        ![Data model object relationship for Commerce Personalization](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/comm/images/b2b_comm_sales_order_obj_relationship.png)
    6. Save and activate the relationship.
    
    Enabling Commerce Personalization requires buyer groups based on Data 360 segments. See [Create a Buyer Group Based on a Data Segment](https://help.salesforce.com/s/articleView?id=commerce.comm_create_data_segment_based_buyer_group.htm&language=en_US).