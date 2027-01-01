---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2489bbd37948041199868b2dd6184775a454e5268ee164bc3c21a86a813b6f8a
title: Set Up the Data Readiness App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_market_dataready_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_market_dataready_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1501a895831c65bd375ea00cc864284048aae68179a747b79690adbbb640c2a3
description: The Data Readiness app provides an overall view of your harmonized data and helps you ensure that your data is classified based on the naming convention that you defined in your workspace.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Set Up the Data Readiness App

The Data Readiness app provides an overall view of your harmonized data and helps you ensure that your data is classified based on the naming convention that you defined in your workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20780e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20780e38 ">To install Marketplace apps:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20780e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. Install the Data Readiness app.
    1. In Marketing Cloud Intelligence, on the **Marketplace** tab, select **Apps**.
    2. Select the app, and click **Get it Now**.
2. Select the dimensions to review.
3. In the **Validation Settings** area, select the validation criteria for each dimension that you selected.
4. To define your own rules, select **Define Validation logic** and then create a validation rule.
5. If you select a harmonized dimension, calculated dimension, mapped field, or classification field, you can upload a validation file in CSV format. The validation file can contain only one column with all the valid values.
6. Click **Next**.
7. In the **Measurements Selection** area, select a measurement from each data stream type that relates to the dimensions that you selected.
8. If not all data sources are relevant for analysis, in the **Data Sources/Streams Selection** area, add filters based on the data stream or data source that you want to analyze.
9. In the **Define Readiness Goal** area, define the range for the success criteria by dragging the arrow to the percentage that you require.
    
    The app dashboard is color-coded according to the goals that you define here.
10. Click **Install**.

Installing the Data Readiness app creates these entities:

- Calculated dimensions
- Calculated measurements
- Reports
- Data streams