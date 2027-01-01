---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95e011f7348354196a04983a251bed833c875bed8eb1189e0384055fc062224a
title: Set Up Data 360 for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_datacloud_commerce_setup_b2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_datacloud_commerce_setup_b2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3416aa02a239cdc70a445a3eda2ab60353e9a6151af3531ce9502b82f99748da
description: To set up Data 360 for B2C Commerce, you need Data 360 and CommerceIntelligenceB2CE licenses.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Set Up Data 360 for B2C Commerce

To set up Data 360 for B2C Commerce, you need Data 360 and CommerceIntelligenceB2CE licenses.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important Data 360 for B2C Commerce setup takes place in your Salesforce org, not Business Manager.

1. At the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/setup_icon_no_border.png), and then select **Setup**.
2. In the Quick Find box, find and select **Commerce Setup Assistant**.
3. On the Set Up Data 360 for Commerce tile, click **Get Started**.
    
    ![Data 360 for Commerce setup for B2C store](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_datacloud_for_commerce_b2c_setup.png)
4. Next to the Set Up Data 360 Connections step, click **Set Up**.
    
    If you have an Enterprise or Unlimited edition, this step begins automatically. Click **Complete Setup** to finish the process.
    
    You’re assigned the Data 360 Admin and Einstein Analytics Admin permission sets, so you can create data streams and access all the Data 360 for Commerce features. Setup also configures Data 360 in your org.
5. Connect B2C Commerce with Data 360.
    1. Next to the Connect to B2C Commerce step, click **Set Up**.
    2. Link B2C Commerce with Data 360. See [Set Up a B2C Commerce Connection](https://help.salesforce.com/s/articleView?id=data.c360_a_connect_commerce_cloud_instance.htm&type=5&language=en_US).
6. Deploy the data streams for B2C Commerce.
    1. From the App Launcher, find and open **Data Cloud**.
    2. On the Data Streams tab, click **New**.
    3. Select the B2C Commerce connected data source, and click **Next**.
    4. Select your connected Commerce instance.
        
        If there’s only one Salesforce org connected to Data 360, it’s selected by default.
    5. Select **Bundles**, select the Order bundle, and then click **Next**.
    6. Select the default data space, and click **Next**.
        
        The installed objects and fields appear. Don’t remove the data objects, fields, or mappings because Data 360 for Commerce relies on the standard installation to populate the dashboards correctly.
    7. Click **Deploy**.
        
        The Data Streams tab shows the progress. When the data streams show an Active status, you’re ready to continue.
7. To return to the Commerce Setup Assistant, at the top of the page, click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/setup_icon_no_border.png) and select **Setup**. In the Quick Find box, find and select **Commerce Setup Assistant**.
8. (Optional) To add inventory data to the dashboards, click **Set Up** for Connect to Omnichannel Inventory. This option appears only if you have Omnichannel Inventory provisioned.
    
    This step imports your Omnichannel Inventory data into Data 360 and creates the necessary data streams and relationships between data model objects.
    
    Connecting inventory data to your existing Intelligence Analytics setup overrides customizations to your dashboards. Reapply the customizations after completing the setup.
9. Next to the Install Intelligence Analytics step, click **Install**.
    
    The installation takes several minutes. To view the updated statuses, refresh the page. When the installation is complete, click **View Intelligence Analytics** to access the Intelligence Analytics dashboards.

To access Intelligence Analytics dashboards from Business Manager in B2C Commerce, select **site**. Select **Merchant Tools Analytics**, and click **Commerce Intelligence**.