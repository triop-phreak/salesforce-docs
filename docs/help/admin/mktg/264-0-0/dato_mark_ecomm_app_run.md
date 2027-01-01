---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3abb5f0c717cf90d268eda3cea630d2e009b90bfc27620c7207a10e4fe72460f
title: Run the Ecommerce Marketing Insights App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_mark_ecomm_app_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_mark_ecomm_app_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6bc7c311566805ac5516bb1550fb67520816c0c7090e9e60246fec648082447
description: See which ecommerce platforms are generating the most revenue, and discover trends so that you can adjust as needed.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Ecommerce Marketing Insights App

See which ecommerce platforms are generating the most revenue, and discover trends so that you can adjust as needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d54763e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d54763e38 ">To view installed Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d54763e38 ">Admins, Power Users, and Viewers</td>

          </tr>
        </tbody>
      </table>

Installing the Ecommerce Marketing Insights app creates a collection with two complementary visualizations: the Ecommerce Marketing Insights collection with two dashboard pages and the Marketing Insights app page available in run mode.

If your data stream wasn’t mapped correctly and is missing the TotalOrderRevenue or MediaCost fields, you must map them. For more information, see [Modify Ecommerce Marketing Insights Settings](https://help.salesforce.com/s/articleView?id=mktg.dato_mark_ecomm_app_modify.htm&release=264.0.0&type=5 "You can add or remove data streams and change how your data is mapped.")

1. In Marketing Cloud Intelligence, on the Marketplace tab, select **Apps**.
2. Click **Installed Solutions**, and select the Ecommerce Marketing Insights app.
3. To change the dates, use the calendar picker at the top of the page. By default, the KPIs Overview tab appears.
    
    ![ecomm\_kpi\_tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_ecomm_KPI_tab.png)
    
    View your total revenue and spend to understand your ROAS (Rate Over Ad Spend) and other KPIs. See which platforms performed better, and view trends over time.
4. To view a detailed analysis of your marketing channel data, select the **Marketing Channels** tab.
    
    ![ecomm\_marketing\_channels](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_mark_ecomm_marketing_channel.png)
    
    View all your marketing channels and their performance. Change the KPI, and view different breakdowns using ROAS, revenue, or spend metrics. View details per channel. When you change the channel, the widgets change accordingly.
5. To view the accompanying dashboard or view more details, click **Go to Dashboard** or move to the **Visualize** tab.