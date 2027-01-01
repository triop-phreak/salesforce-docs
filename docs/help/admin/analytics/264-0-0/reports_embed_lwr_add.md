---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bbf9dbf79b0a6808a052218251c80ee5c8179dc5e625bbac1beb293f2cd3449
title: Add a Lightning Report to an LWR Experience Cloud Site (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_embed_lwr_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_embed_lwr_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72f4adab78d207a424775138fe3280dcd09b5b9735a171366eb094d96b1f0b3
description: Give your partner users direct access to a Lightning report by embedding it on your Lightning Web Runtime (LWR)-based Experience Cloud site. In Experience Builder, add the Lightning Report component to a page, select the report, and publish the site.
products:
  - Cross Cloud
release: "264"
---
# Add a Lightning Report to an LWR Experience Cloud Site (Beta)

Give your partner users direct access to a Lightning report by embedding it on your Lightning Web Runtime (LWR)-based Experience Cloud site. In Experience Builder, add the Lightning Report component to a page, select the report, and publish the site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d81087e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81087e73 ">To access Experience Builder and add the Lightning Report component to an LWR
              site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81087e73 ">Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81087e73 ">To view the report on the published LWR site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81087e73 ">Run Reports and Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Lightning Reports in LWR Experience Cloud Sites is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. From Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**.
2. Select **Show Lightning reports in Lightning Web Runtime (LWR)-based Experience Cloud sites (Beta)**.
3. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
4. Click **New** and [create an LWR site in Experience Cloud](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-create.html).
5. Under My Workspaces, click **Builder**.
6. In Experience Builder, from Components, drag the **Lightning Report** component to the desired location on the LWR page.
    
    ![Selecting the Lightning Report compoment in LWR Experience Cloud site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_embed_report_lwr.png)
7. Select the Lightning report component and enter the report ID.
    
    The report ID is the 18-character code beginning with 00O that is found in the URL when viewing a report.
8. To publish your LWR site, click **Publish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note To view report charts and data on the published site, partner users must have viewer access to the report folder. They must also have read access to the objects and fields used by the report.