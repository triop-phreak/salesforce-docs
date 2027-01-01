---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 23571d8f03d0f00e19bb06b10c74d6b55d29bff604a76f158d5fdd6f21f15819
title: Install the Caseworker Productivity Analytics App by Using Guided Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_install_caseworker_productivity_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_install_caseworker_productivity_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e063d2009111a20eddd28150cac62e85a3c90df859599bc5a3dcfe963fd3856e
description: Use Guided Setup to install the caseworker productivity analytics app and automatically add the Workload Management Analytics dashboard to the Public Sector Benefit Management app.
products:
  - Public Sector
release: "264"
---
# Install the Caseworker Productivity Analytics App by Using Guided Setup

Use Guided Setup to install the caseworker productivity analytics app and automatically add the Workload Management Analytics dashboard to the Public Sector Benefit Management app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33705e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33705e63 ">To install the caseworker productivity analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33705e63 ">CRM Analytics Plus Admin AND TCRM for Public Sector Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33705e63 ">To view the Auto-Installed App setup page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33705e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note You can also use Guided Setup to assign analytics permissions to users, to enable CRM Analytics, and to update the caseworker productivity analytics app.

1. From Setup, in the Quick Find box, enter Caseworker, and then select **Set Up Caseworker Productivity Analytics**.
2. Expand **Install the App**.
3. To install the Workload Management Analytics and Case Analytics dashboards, turn on **Install Caseworker Productivity App**.
    
    Auto-installation of the app begins.
4. To monitor installation progress, in the Quick Find box, enter Auto-Installed Apps, and then select **Auto-Installed Apps**.
5. Click **Requests**.
    
    When installation completes, confirm that the Workload Management Analytics dashboard is on the homepage of the Public Sector: Benefit Management app.
6. From the App Launcher, find and select **Public Sector: Benefit Management**.

To make the Case Analytics dashboard available to users, add it to the case record page.

#### See Also

- [Monitor Auto-Installed Apps](https://help.salesforce.com/s/articleView?id=analytics.bi_auto_install_apps.htm&type=5&language=en_US)
- [Add the Case Analytics Dashboard to the Case Record Page](https://help.salesforce.com/s/articleView?id=ind.psc_embed_case_analytics_dashboard.htm&release=264.0.0&type=5 "Give caseworkers insight into the time taken to process a case by adding the Case Analytics dashboard to the case record page.")