---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7189c08d7a9c1d3c659180dfa17063586d74c7cae81a13a8542a7dcfb71f833
title: Set Up Expression Set for Linear Media Ratings KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_sales_management_ratings_expression_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management_ratings_expression_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cb1d2cd54958cc04a8aa8518e9e07db92801a7f6aa46337397aa52bdca8c129
description: Configure expression set to define specifc KPI values and the calculation logic for linear media ratings. Before setting up the expression set, make sure that you've set up decision table to define the data source and conditions for your KPI projections.
products:
  - Media
release: "264"
---
# Set Up Expression Set for Linear Media Ratings KPIs

Configure expression set to define specifc KPI values and the calculation logic for linear media ratings. Before setting up the expression set, make sure that you've set up decision table to define the data source and conditions for your KPI projections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111004e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111004e60 ">To set up an expression set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111004e60 ">
              <p style="margin-bottom:0;">Media Cloud Runtime</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Expression Set Templates**.
2. In the list of expression set templates, open the Linear KPI Projection V1 template.
3. Click **Save As**, and select **New Expression Set**.
4. In the New Expression Set window, deselect **Initialize resources with default values**.
5. Save and activate the template.