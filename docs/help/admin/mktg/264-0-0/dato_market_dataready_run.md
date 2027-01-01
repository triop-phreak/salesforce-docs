---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 117fdc865b800d8ba5cf0d6faab65bd110ddcd82fc94cd67310f2133efa5f8d0
title: Run the Data Readiness App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_dataready_run.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_dataready_run.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f42301d923298b36aa56ba58fee1656f26204603ef6b2e4cc2f256e75b155a0d
description: Run the Data Readiness app to monitor the quality of your data harmonization efforts. Review and analyze the success rates for each harmonization dimension, and filter the data by data sources and data streams. After the app installs, two new app pages are created for you and appear in your dashboards.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Run the Data Readiness App

Run the Data Readiness app to monitor the quality of your data harmonization efforts. Review and analyze the success rates for each harmonization dimension, and filter the data by data sources and data streams. After the app installs, two new app pages are created for you and appear in your dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d73237e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d73237e38 ">To run Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d73237e38 ">Admin, Power User, or Viewer</td>

          </tr>
        </tbody>
      </table>

1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
2. Click **Installed Solutions**, and select the **Data Readiness** app.
3. To view your overall score by the selected measurement, select the **Harmonization Field** page. The main KPI used on this page is **Score by Measurement**.
    
    ![View overall score by selected measurement](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_dataready_score.png)
    
    Use this example to better understand the calculation.
    
    ![Example shows Facebook vs Google Analytics](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_dataready_fb_vs_ga.png)
    
    Which harmonization fields show the best score? A bar graph shows all the dimensions that were selected during installation and which fields had the best score.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Score Overview</strong></td><td class="slds-cell-wrap">The table provides an overview of your harmonized fields and their scores based on the measurement for each data stream, data source, and harmonization field.</td></tr><tr class=""><td class="slds-cell-wrap"><strong class="uicontrol">Score Trend</strong></td><td class="slds-cell-wrap">The line chart displays the score over the past two months.</td></tr></tbody></table>
4. For an overview of the patterns found, select the **Patterns** page. If you didn’t select harmonized dimensions during installation, this page doesn’t contain any data. The main KPIs used on this page are **Structure Score by Measurement** and **Structure Score by Dimension**.
    
    ![Patterns page show structure score by measurement and dimension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_dataready_structure.png)
    
    Here’s an example to better understand the difference between these two calculations.
    
    ![example shows calculations](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/market/dato_market_dataready_example.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><td class="slds-cell-wrap">Patterns Overview</td><td class="slds-cell-wrap">The table displays all the patterns based on the harmonized dimensions.</td></tr><tr class=""><td class="slds-cell-wrap">Extraction Score</td><td class="slds-cell-wrap">The graph shows how much source data was valid.</td></tr></tbody></table>
    
    Which Data Stream/Source Has the Best Readiness Score? The bar graph displays which data stream or data source scored the highest based on an average score of the source dimensions and measurements.