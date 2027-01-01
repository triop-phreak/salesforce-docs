---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31634053625400869ec302dcbf7daabaf66222311aeb056879ef65da747089e2
title: Configure the Sales Insights Semantic Model and Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_create_sales_insights_sdm.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_create_sales_insights_sdm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c59298be931fde09f53be23699bdf4c25a613ebd3e942e17b2027c7422bb0b82
description: The Tableau Next Sales Insights Model and Metrics template offers comprehensive visibility into your sales data. It includes key metrics for analyzing sales, team performance, leaderboards, stage progression, conversion rates, and sales lead analysis. This template installs the semantic model along with 15 pre-configured metrics and over 70 calculated fields. Designed for sales managers and key stakeholders, these insights provide a detailed breakdown of performance and forecasting across multiple dimensions, empowering them to monitor sales progress, pinpoint areas for improvement, and make data-driven decisions.
products:
  - Tableau Next
release: "264"
---
# Configure the Sales Insights Semantic Model and Metrics

The Tableau Next Sales Insights Model and Metrics template offers comprehensive visibility into your sales data. It includes key metrics for analyzing sales, team performance, leaderboards, stage progression, conversion rates, and sales lead analysis. This template installs the semantic model along with 15 pre-configured metrics and over 70 calculated fields. Designed for sales managers and key stakeholders, these insights provide a detailed breakdown of performance and forecasting across multiple dimensions, empowering them to monitor sales progress, pinpoint areas for improvement, and make data-driven decisions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44916e54">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 ">To view Marketplace templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 ">To install semantic models in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 ">To install and view Sales Insights:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44916e54 ">Sales Insights user permission</td>

          </tr>
        </tbody>
      </table>

This template requires:

- Customer 360 Data Model installed in Data 360
- Sales Insights data kit installed in Data 360
- Sales DMOs: Account, Lead, Opportunity, Opportunity History, Opportunity Stage, Task, Contact Point Address, and Calendar Event.

For full functionality, you need the User, Business Period, Forecasting Fact, and Forecasting Item DMOs.

This template is designed to work with the Customer 360 data model that incorporates data from multiple parts of your business, like sales, service, marketing, and commerce.

1. On the Tableau Next home page, select **Marketplace**.
    1. In the Search box, enter Sales, and select the Sales Insights Model and Metrics tile.
    2. Or, from your Tableau Next workspace, click **Add**, and select **Semantic Model**.
        
        ![The semantic model option in the Add dropdown list.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_add_sm_to_workspace.png)
    3. Under Create New, select **From Marketplace**.
        
        ![Create a semantic model from the Marketplace.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_create_sm_from_mrktplc.png)
    4. Select the Sales Insights Model and Metrics tile.
        
        ![Select the Sales Insights Model and Metrics template.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_salesinsights_semantic_model_mrktplc_template.png)
2. View the template details and click **Next**.
3. Select the data space for the semantic model.
4. Click **Next** to start the installation process.

The template checks your org to make sure that all prerequisites and permissions are set up correctly to install the semantic model and its supporting metrics. If the template validation is successful, the installation process begins. If it fails, you’re provided with a list of errors to resolve.

#### See Also

- [_Salesforce Help:_ Sales Insights](https://help.salesforce.com/s/articleView?id=sales.sales_insights.htm&language=en_US)