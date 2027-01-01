---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2397bf032f9887148b31da6f44239d8398315a55d58f4b698acc7ff9d44a7721
title: Create a Logical View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/dato_data_lakes_query_logical.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.dato_data_lakes_query_logical.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b5c3fd588496f03114c03ab8075ad3e79abdc199557964b46db56d05f8193c44
description: You can call a query from another query by creating a view. The view saves the entire query statement so that you don’t have to rewrite it.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Create a Logical View

You can call a query from another query by creating a view. The view saves the entire query statement so that you don’t have to rewrite it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100398e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100398e38 ">To create a Granular Data Center query view:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100398e38 ">Admin</td>

          </tr>
        </tbody>
      </table>

1. From the **Connect & Mix** tab, select **Granular Data Center**, and then **Granular Data Query**.
2. On the **Query Library** tab, select a saved query and click **Settings**.
3. Under **Create View**, select **Save this query as a logical view**.
4. For **Set View Name**, enter a name. Use only lowercase letters and no spaces.
5. Save your changes.
6. To call this view, enter the saved name in a query.
    
    ![Saved query](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-salesforce_datorama-264-0-0-production-enus/fdb9bd59-7fcc-4cbe-b8e2-95fc841d5e23/salesforce_datorama/images/datalakes/data_lake_query_saved_view.png)