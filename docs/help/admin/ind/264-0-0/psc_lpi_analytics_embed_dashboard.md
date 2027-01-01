---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8ba75ddf2cf3424629f788b37a5ab888b95bff35787180e7a9479d0fe51be5cd
title: Add License, Permit, and Inspections Analytics to Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_lpi_analytics_embed_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_lpi_analytics_embed_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b4a8861c0f785faf99b3d1a268cd1ff68d8f97e5a615ed339b52af68de93cd5
description: Give users visibility into license, permit, and inspections analytics by adding the analytic app’s dashboards to Lightning pages in Public Sector.
products:
  - Public Sector
release: "264"
---
# Add License, Permit, and Inspections Analytics to Lightning Pages

Give users visibility into license, permit, and inspections analytics by adding the analytic app’s dashboards to Lightning pages in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d108099e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108099e63 ">To view pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108099e63 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d108099e63 ">To create and save pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d108099e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

You can add any CRM Analytics dashboard to any Lightning page in Public Sector. Here's how to add the Account Insights license, permit, and inspections dashboard to your home page.

1. In a Public Sector app, click the app navigation menu and select **Home**.
2. Click ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/analytics_gear_icon.png), and then select **Edit Page**.
3. From the list of standard components, drag **CRM Analytics Dashboard** to the page canvas.
4. Use the Dashboard dropdown list to select the Account Insights dashboard.
5. Specify the component's attributes. Enter:
    
    `{"datasets":{"Account":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`
6. Save your changes and exit Lightning App Builder.

#### See Also

- [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US)