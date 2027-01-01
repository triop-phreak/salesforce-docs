---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7482a19aaf218a982c5149d55a99ac989710d7b177995250ef16fb3ef57129a6
title: Future-Dated Orders and Order Queuing in CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_future_dated_orders_and_order_queuing_in_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_future_dated_orders_and_order_queuing_in_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04bcb18e59b4207388ae8a1525cbe217826fcbdc317aa50fca44285d9518214a
description: You create a Future-Dated Order (FDO) when you want to create an order today but provision it in the future.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Future-Dated Orders and Order Queuing in CPQ

You create a Future-Dated Order (FDO) when you want to create an order today but provision it in the future.

For example, a user is about to move from one home to another and wants to transfer the existing cable TV service to the new home. However, the user plans to move within three days and requests the move of the cable TV service to be completed after three days, that is, if today is Dec 1st, the user wants the move to be completed on Dec 3rd.

Using the Future-Dated Orders feature, you can create a new order or modify an existing order that can be submitted in the future. You can create a new order with the requested start date in the future or change an existing order and set the requested start date in the future. When you submit a future-dated order, the order moves into the queued order list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

An order is queued only when the requested start date is in the future.

To create and view future-dated orders and order queuing:

1. Enable order queuing.
    1. Using the Lightning App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/image8.png), search for **Vlocity CMT Administration** and open it.
    2. Click **Enable Features** under Custom Settings.
    3. Enable the **Future-Dated Order queue** option. It is disabled by default. Click **OK** when prompted.
2. Create a future-dated order.
    1. Using the Lightning App Launcher ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/image8.png), search for **Orders** and open it.
    2. Click **New** to create a new order. See [Create an Order Using Industries Cart](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_order_using_vlocity_cart.htm&release=264.0.0&type=5 "You can create an order from the Industries Cart instead of the Account page.").
    3. In the **Requested Start Date** field enter a future date.
    4. Click **Save**.
3. Submit the future-dated order.
    1. On the Orders tab, click the future-dated order you created.
    2. Click **Configure Order**.
    3. Select a price list, for example, B2C.
    4. Select the product(s) you want to add to the future-dated order.
    5. Click **Add to Cart**.
    6. When you finalize your order, click **Submit Order**.
4. View queued orders.
    1. Go to the App Launcher, search for **Queued Orders** and open it.
        
        ![The Queued Orders list with the Submit All and Force Submit buttons highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_02_24_at_5_26_12_pm.png)
    2. To submit a queued future-dated order before its requested start date by clicking the **Force Submit** action. The order is then removed from the queued order list.
    3. You can submit all orders at a time by clicking **Submit All** on the Queued Orders page. This triggers a batch job schedule to submit all orders. You can use this option in case a batch job submission is missed.

## Scheduling a Submit-Batch Job for Queued Orders

The queued orders are submitted on a future date specified in the Requested Start Date field. For submitting a queued order, you must schedule and run a batch job.

To schedule a submit-batch job:

1. Go to Vlocity App Launcher, search for **Queued Orders** and open it.
2. On the **Queued Orders** tab, select the future-dated queued order for which you want to schedule a submit job.
3. Click **Schedule Submit Job**.
    
    The Queued order dialog box is displayed.
4. Enter a Cron expression. A Cron expression is a time-based job scheduler typically used to execute some routine. Cron expressions allow you to configure the frequency in which a batch job should run. A default Cron value, 0 0 \* \* \* ? is configured that runs the batch job every hour.
    
    ![The Queued Orders tab with the default Cron value and no batch scheduled.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_01_13_at_11_21_21_am.png)
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Examples of Cron values to use for batch scheduling">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43004e350">
                      <p style="margin-bottom:0;">Expression</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d43004e356">
                      <p style="margin-bottom:0;">Description</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e350 ">
                      <p style="margin-bottom:0;">0 0 1 3 * * ?</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e356 ">
                      <p style="margin-bottom:0;">Runs every day at 1 PM</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e350 ">
                      <p style="margin-bottom:0;">0 0 22 ? * 6L</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e356 ">
                      <p style="margin-bottom:0;">Runs the last Friday of every month at 10 PM</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e350 ">
                      <p style="margin-bottom:0;">0 0 10 ? * MON-FRI</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e356 ">
                      <p style="margin-bottom:0;">Runs Monday through Friday at 10 AM</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Expression" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e350 ">
                      <p style="margin-bottom:0;">0 0 20 * * ? 2010</p>
                    </td>

                    <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d43004e356 ">
                      <p style="margin-bottom:0;">Runs every day at 8 PM during the year 2010</p>
                    </td>

                  </tr>
                </tbody>
              </table>
5. Click **Schedule**. The batch job starts and a Scheduled successfully message appears.
6. To check the scheduled batch job details, click **Schedule Submit Job** again. You will see the batch job details such as Scheduled on, Current job status, Next fire time, Previous fire Time, and Cron expression. You can reschedule a batch job by using the same or a different Cron value.
    
    ![The Queued Orders tab with the default Cron value and information about the next scheduled batch.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/screenshot_2020_01_13_at_11_55_36_am.png)