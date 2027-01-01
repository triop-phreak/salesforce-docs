---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21278942dadf1cfe825ea16040147e096eca7f811e3ddd161e295dfaf3de2549
title: Add the Case Analytics Dashboard to the Case Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_embed_case_analytics_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_embed_case_analytics_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88ed3716b78aea13d826dd821043a23ef36d3e0a7caa522952c535f1c60dcf82
description: Give caseworkers insight into the time taken to process a case by adding the Case Analytics dashboard to the case record page.
products:
  - Public Sector
release: "264"
---
# Add the Case Analytics Dashboard to the Case Record Page

Give caseworkers insight into the time taken to process a case by adding the Case Analytics dashboard to the case record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d124620e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124620e63 ">To access cases:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124620e63 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124620e63 ">To edit page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d124620e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Cases**.
2. Select a case record.
3. Click ![The Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
    
    If you don’t have a case in your org, from Setup, create a case record page by using Lightning App Builder and then follow these steps to embed the dashboard in the page.
4. Drag **CRM Analytics Dashboard** component onto the page canvas.
5. In the Properties pane, for Dashboard, select **Case Analytics**.
6. Save your changes and activate the page.

#### See Also

- [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US)
- [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US)