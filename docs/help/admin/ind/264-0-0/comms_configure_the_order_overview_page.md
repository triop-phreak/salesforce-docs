---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1adf4ef862122981fa14f7fed94793364ec7ba322c926a4a64c269aa39f726c1
title: Configure the Order Overview Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_the_order_overview_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_the_order_overview_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b8df7b1da002bfacae65c89d6007b041d3eabf50f8a1ae3cfb7e1e75436dc900
description: Configure an order overview page in the Salesforce console app by using the Order object record. This read-only page provides a complete snapshot of order details, such as product information, pricing, and promotions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Configure the Order Overview Page

Configure an order overview page in the Salesforce console app by using the Order object record. This read-only page provides a complete snapshot of order details, such as product information, pricing, and promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

1. From the App Launcher, search for and open the Salesforce console app that you want to add the order overview page to.
2. From the Orders list, open an order.
3. From the Setup menu, select **Edit Page**.
4. Click the Tabs section where you want the order overview page to appear.
5. To create a duplicate of an existing tab, in the right pane, click **Add Tab**.
6. Click the tab name, and from the Tab Label dropdown, select **Custom**.
7. In Custom Label, enter a tab name, and click **Done**.
    
    For example, enter a custom label such as Overview.
8. Click the new tab to open its console.
9. Search and drag these components to the new tab’s console from the left pane.
    
    - cpqCartOrderOverviewHeader
    - cpqCartOrderOverview
    - cpqCartFooterWrapper
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note We recommend that you arrange the components in the order listed.
10. Save the changes.
11. Click **Activation: Order Record Page**.
12. On the App, Record Type, and Profiles tab, click **Assign to Apps, Record Types and Profiles**. Select the Lightning app, form factor, record type, and profile for the new page.
    1. Select the Lightning app where you want the new page to appear, and click **Next**.
    2. Select the form factor applicable for the page, desktop or phone, or both, and click **Next**.
    3. Select the record types that you want to show on the Order Record page, and click **Next**.
    4. Select the profiles that you want to show on the Order Record page, and click **Next**.
13. Save the changes.
    
    When you open an order, you can see the new page.