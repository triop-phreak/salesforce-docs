---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3240777250463fc2300f830b30a5f9ecf215a2139f9a764c44999fbb105a5e91
title: Perform a Pricing Adjustment Batch Job
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/pricing_perform_pricing_adjustment_batch_job.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.pricing_perform_pricing_adjustment_batch_job.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58609e895d13ded6d085afdc1474a7e276f7507dc189c55744ba8e497cdc1aa9
description: Before you begin a pricing adjustment batch job, remember the following.
products:
  - Revenue Cloud
release: "264"
---
# Perform a Pricing Adjustment Batch Job

Before you begin a pricing adjustment batch job, remember the following.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d156179e41">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d156179e41 ">To view pricing adjustment batch job logs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d156179e41 ">Salesforce Pricing Design Time</td>

          </tr>
        </tbody>
      </table>

- All bulk updates are made to a product's price. So, you can make a bulk update to any price adjustment schedule or price book.
- You can update up to 200 pricing records in a batch.
- Don’t run multiple batch jobs simultaneously. Wait for each job to complete before starting the next one.

Let’s consider a scenario where we need to make a bulk update of increasing the price by $10 of all products whose product selling model is set to Evergreen.

1. From App Launcher, find and select **Price Management**.
2. From the app navigation menu, select **Price Books**.
3. Select **Standard Price Book**.
4. On the Related tab, under the Price Book Entries section, click **View All**.
    
    A list of all the price book entries associated with the Standard Price Book are displayed.
5. Based on our example, select all the entries whose product selling model is Evergreen.
6. Select **Pricing Adjustment Batch Job**.
    
    ![Pricing Adjustment Batch Job button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pricing/pricing_pricing_batch_job_button.png)
7. In the Update Price Book Entries window, specify these details.
    
    1. Update Type: Amount
    2. Update Value: $10
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note
    
    - The update value depends on the update type selected. There are three types of updates - Amount, Percentage, and Override.
    - To increase the value of your record, add a whole number. To decrease the value of a record, add a negative value. If the update type is Amount, and you want to increase the dollar value of your records, enter 10, and to decrease the adjustment value, enter -10.
8. If you’re making changes to a price adjustment schedule, then you’ll need to provide effective dates.
    
    Price book entries only store the price of a product and don’t have effective dates associated with their records.
9. Save your changes.