---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdf2eccd292b120632f4673783d8525fc70d2b9b6474c40682c16b33c71788e7
title: Access the Tableau Next Analytics Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_tableau_next_setup_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_tableau_next_setup_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2826c72552ccf645f8e6131c88346de2573542d077dcf2eb42873960a0f1de20
description: To make it easy to view your insights, add the Automotive Dashboards to your Navigation Bar.
products:
  - Automotive
release: "264"
---
# Access the Tableau Next Analytics Dashboards

To make it easy to view your insights, add the Automotive Dashboards to your Navigation Bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Automotive Cloud Add-on License</td></tr></tbody></table>

To add the Automotive Dashboards to your navigation bar, create a lightning page and then add the dashboard to the page via the Lightning app builder. For information about building a lightning page with the Lightning App Builder, see [Create an App Home Page with the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_app_page.htm&language=en_US&type=5).

## Add a Dashboard to the Navigation Bar

1. From Setup, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Click **New**.
3. Select App Page, then click **Next**.
4. Give your app page a label and click **Next**.
5. Select a page template and click **Done**.
6. In the Components panel, search for Tableau Next Dashboard and drag it onto the page canvas.
7. In the properties panel on the right, click the Dashboard field and select the Automotive dashboard you want to display:
    1. Vehicle Portfolio Insights
    2. Original Equipment Manufacturer Performance
    3. Dealer Performance
    4. Dealer Performance - RDR
    5. Leads Intelligence
8. Optionally, set the Height (px) and the Open Dashboard display mode.
    
    The default value for this is 300.
9. Click Save, then click Activation to activate the page and assign it to your Lightning app.
    
    This is required for the dashboard to appear in the Navigation Bar.

See [Use Tableau Next Analytics Dashboards](https://help.salesforce.com/s/articleView?id=ind.auto_tableau_next_use_db.htm&type=5&language=en_US).