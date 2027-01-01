---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4369c65e33b2f686f941aeb384fd011aaca3a5466e89b3caed20c44dfa3d6e4f
title: Get Sales Predictions with the Einstein Discovery for Sales Analytics App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_ed_for_sales.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_ed_for_sales.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b64865fbdbf84d87f2156b20bdee99b71f82e9f69dc8d458cb32edfdacf53bd
description: Identify your most promising accounts—the largest potential opportunities or the ones that you have the greatest chances of winning or closing quickly. The Einstein Discovery for Sales Analytics template guides you through creating the app.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Sales Predictions with the Einstein Discovery for Sales Analytics App

Identify your most promising accounts—the largest potential opportunities or the ones that you have the greatest chances of winning or closing quickly. The Einstein Discovery for Sales Analytics template guides you through creating the app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition. Requires a CRM Analytics Plus license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197474e64">Permission Sets
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197474e64 ">To create and manage the Einstein Discovery for Sales Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197474e64 "> CRM Analytics Plus Admin permission set</td>


          </tr>
          <tr class="">
            <td data-label="Permission Sets Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197474e64 ">To use the Einstein Discovery for Sales Analytics app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197474e64 ">CRM Analytics Plus User permission set</td>

          </tr>
        </tbody>
      </table>

Before you create an app, make sure that you’ve created the [Sales Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_app_sales_wave.htm&release=264.0.0&type=5 "Sales Analytics brings the power of Analytics to Sales Cloud on any device that supports Analytics. With intuitive visualizations based on your Salesforce data, Sales Analytics lets you move from insight to action quickly and helps you turn data into smarter sales.") app and scheduled its daily dataflow.

1. From the Analytics tab or Analytics Studio, click **Create** and then select **App**.
2. Select the Einstein Discovery for Sales Analytics template to open the guided flow.
3. If you have an Einstein Discovery for Sales app, choose whether to base this app on an existing one or create another. Click **Continue**.
4. Select a Sales Analytics app opportunities dataset for the Einstein Discovery story and how you want the prediction to help. Select **Looks good, next**.
5. Add fields to improve your story’s predictions. The template has selected the most useful fields for you. Click **Looks good, next**.
6. Name and create your app.
    
    A tab opens for your app, which takes a few minutes to create. When you see the Application Complete! message, refresh the page to view the story, dataset, and dashboard showing the predictions.
7. Add the dashboard to your Sales Analytics app.
    1. Open the dashboard.
    2. In the dropdown menu, select **Clone in New Tab**.
    3. Click **Save**, and in App select the Sales Analytics app that you want to add the dashboard to.
    4. Click **Save**.
        
        A copy of the dashboard now displays with the other dashboards in your Sales Analytics app.

You can’t update the Einstein Discovery story using the Reconfigure App action. To change your story, create another Einstein Discovery for Sales Analytics app.

#### See Also

- [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.")