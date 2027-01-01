---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 704de25be91eb2a8fd19b5238554f8632052cceb40b7f3b89603371552f36038
title: Set Up Decision Table for Linear Media Ratings KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ratings_decision_table.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ratings_decision_table.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e911c117b46be301f9e960d77636cf0b2234d9c2508aad9258140ed15b506fb8
description: The decision table defines the data source and conditions for your KPI projections.
products:
  - Media
release: "264"
---
# Set Up Decision Table for Linear Media Ratings KPIs

The decision table defines the data source and conditions for your KPI projections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105499e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105499e60 ">To set up a decision table:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105499e60 ">
              <p style="margin-bottom:0;">Media Cloud Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Lookup Tables**, and then click **Create**.
2. In the New Lookup Table window, select **Decision Table**, and click **Next**.
3. In the New Decision Table window, from the Application Usage list, select **Default**.
4. Select the LinearKPIProjection template from the bottom of the page. The name and the API name for the decision table are populated based on the template.
5. Click **Save & Next**, and then click **Finish**.
6. Activate the decision table, and click **Upload CSV** to upload you data.
7. Upload the CSV file, and click **Add Data**.
8. Activate the decision table.