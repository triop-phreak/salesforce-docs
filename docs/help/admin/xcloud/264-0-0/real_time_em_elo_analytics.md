---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95c477b235f1cd15312c72d098b53e596c7088ce97458b451caedb32ca0ffa7c
title: Analyze Log Data with Salesforce Direct
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/real_time_em_elo_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.real_time_em_elo_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af67bda3c6c204fbb39e1cb4c1fad0bcd2a5fca4e4140ddfc722fd7b682707a3
description: Transform your log data into clear, insightful visualizations. Explore Event Log Objects in CRM Analytics with Salesforce Direct using a variety of engaging chart types.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Analyze Log Data with Salesforce Direct

Transform your log data into clear, insightful visualizations. Explore Event Log Objects in CRM Analytics with Salesforce Direct using a variety of engaging chart types.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important This feature is only available to Hyperforce customers. Log data is retained for up to 30 days.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs), and Lightning
              Experience</td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
                Editions</p>
              <p style="margin-bottom:0;">Requires Salesforce Shield or Salesforce Event Monitoring add-on
                subscriptions.</p>
            </td>
          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:49.504950495049506%">
          <col style="width:50.495049504950494%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" colspan="2" style="vertical-align:top;">User Permissions Needed </td>
          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To query and view event log object data: </p>
            </td>
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">View Event Log Object Data</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Analytics Studio, and select **Analytics Studio**.
2. To create a dashboard, click **Create** and then, from the dropdown list, select **Dashboard**.
3. Drag the **Chart** option to your dashboard.
4. To select a data source, click the new chart.
5. In the data source window, go to the **Salesforce Object** tab.
6. To see all event log objects, search for event log.
7. Select the event log object data you want to visualize. See [Visualize Data With Charts](https://help.salesforce.com/s/articleView?id=analytics.bi_visualize.htm&type=5&language=en_US).
8. You can visualize your data in a variety of chart types using Salesforce Direct. Limit the number of panels on your dashboard to avoid any timeouts. See [Salesforce Direct Data Queries](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_step_sf_direct_limitations.htm&type=5&language=en_US).
    
    ![Event Log Object dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/ELO_Dashboard.png)