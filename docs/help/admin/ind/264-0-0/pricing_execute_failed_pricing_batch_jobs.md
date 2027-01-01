---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d503e570bd233e0d3c36af2284d0e9d5aa8d8d19e2c698ac6f1730bc98a9899b
title: Fix and Execute Failed Pricing Adjustment Batch Jobs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_execute_failed_pricing_batch_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_execute_failed_pricing_batch_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 20d472090f347b423945d564a7a51b11085d8ef4fea675d3ea5b7602810d7355
description: You can resolve issues with your failed records by making the necessary edits and running the pricing batch job again. For example, a pricing adjustment batch job may fail when an adjustment relies on a product attribute that is missing or invalid.
products:
  - Revenue Cloud
release: "264"
---
# Fix and Execute Failed Pricing Adjustment Batch Jobs

You can resolve issues with your failed records by making the necessary edits and running the pricing batch job again. For example, a pricing adjustment batch job may fail when an adjustment relies on a product attribute that is missing or invalid.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24772e41">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24772e41 ">To view pricing adjustment batch job logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24772e41 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

1. From App Laucher, search and select **Price Adjustment Batch Jobs**.
2. Open a failed or partially completed pricing adjustment batch job.
3. In the Related tab, see the list of failed records under Pricing Adjustment Batch Job Log.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)
    
    Tip To see the entire list of failed or partially completed jobs, select **View All** under Pricing Adjustment Batch Log. The entire list appears in a new tab, making it easier to filter through the records.
4. Select ![Dropdown icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_dropdown_icon.png) against each record and make your edits.
5. To execute the pricing adjustment batch job again, select **Rerun**.