---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 660c45a633f4e23acf50b8bcff07145b11c42abb3d6fe0304bd75e640650c6ef
title: Review Data Uploaded to Tableau Next
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/tua_data_review_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.tua_data_review_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03f98fd1a7476779150bbcf0225463a64245d840ea6dacc2cd9bcd832a1adea2
description: After you upload an existing data asset or a file to a Tableau workspace, you can review the fields and data types, along with up to 100 rows of data in each field. After reviewing, you can use newly uploaded data immediately for models or visualizations.
products:
  - Tableau Next
release: "264"
---
# Review Data Uploaded to Tableau Next

After you upload an existing data asset or a file to a Tableau workspace, you can review the fields and data types, along with up to 100 rows of data in each field. After reviewing, you can use newly uploaded data immediately for models or visualizations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=analytics.tua_editions.htm&amp;language=en_US" target="_blank">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19220e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e56 ">To upload data and create visualizations in Tableau Next:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19220e56 "><span>Tableau Unmetered Platform Analyst or Tableau Next Platform Analyst</span> permission set</td>

          </tr>
        </tbody>
      </table>

![Screen display of the fields imported from file, including sample data for review.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-tua-264-0-0-production-enus/0be67ed5-a02c-4d29-9b74-8f51fab85e14/tua/images/tua_data_review_data.png)

1. Review the column headers to make sure that the metadata is clear and accurate.
2. Check that the sampled data matches what’s expected in each column, including the data type.
3. Save the uploaded data and decide next steps.
    - To finalize the uploaded data and return to the workspace, click **Save**.
    - To model the metadata associated with the data, click **Create a Semantic Model**.
    - To visualize the data, click **Create a Visualization**. Because a visualization is based on a semantic model, Tableau generates a basic semantic model to create the visualization.