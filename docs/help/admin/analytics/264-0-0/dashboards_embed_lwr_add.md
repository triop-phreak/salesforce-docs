---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e5c04543fbbb48406f7e213b0a7a448f88d5a54445605d2df0eeab2a2d25db7
title: Add a Lightning Dashboard to an LWR Experience Cloud Site (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/dashboards_embed_lwr_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.dashboards_embed_lwr_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b41a701ef3927abb83f6b148089d4112ca616c619e17115db4d563c182ae725
description: Give your partner users direct access to a Lightning dashboard by embedding it on your Lightning Web Runtime (LWR)-based Experience Cloud site. In Experience Builder, add the Lightning Dashboard component to a page, select the dashboard, and publish the site. Lightning dashboards added to an LWR Experience Cloud site are available in view mode only.
products:
  - Cross Cloud
release: "264"
---
# Add a Lightning Dashboard to an LWR Experience Cloud Site (Beta)

Give your partner users direct access to a Lightning dashboard by embedding it on your Lightning Web Runtime (LWR)-based Experience Cloud site. In Experience Builder, add the Lightning Dashboard component to a page, select the dashboard, and publish the site. Lightning dashboards added to an LWR Experience Cloud site are available in view mode only.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d15748e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15748e72 ">To access the Experience Builder and add the Lightning Dashboard component to an LWR
              site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15748e72 ">Create and Set Up Experiences</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d15748e72 ">To view the Lightning dashboard on the published LWR site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d15748e72 ">Run Reports and Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Lightning Dashboards in LWR Experience Cloud Sites is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer’s sole discretion.

1. From Setup, in the Quick Find box, enter Reports and select **Reports and Dashboards Settings**.
2. Select **Show Lightning dashboards in Lightning Web Runtime (LWR)-based Experience Cloud sites (Beta)**.
3. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
4. Click **New** and [create an LWR site in Experience Cloud](https://developer.salesforce.com/docs/platform/exp-cloud-lwr/guide/get-started-create.html).
5. Under My Workspaces, click **Builder**.
6. In Experience Builder, from Components, drag the **Lightning Dashboard** component to the desired location on the LWR page.
    
    ![Selecting the Lightning Dashboard compoment in LWR Experience Cloud site](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd_embed_dashboard_lwr.png)
7. Select the Lightning dashboard component, and enter the dashboard ID.
    
    The dashboard ID is the 18-character code beginning with 0FK that is found in the URL when viewing a dashboard.
8. To publish your LWR site, click **Publish**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note To view Lightning dashboards on the published site, partner users must have viewer access to the dashboard and report folders. They must also have read access to the objects and fields used by the reports.