---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c373a29d1fce457d6e2f8f3ea8e4d7ef639d1f0c31ea8d5fb0af603bb72fe010
title: Disable Batch Job Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_disable_batch_job_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_disable_batch_job_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c3ca00980732d3178b91a69585de83013551e5a28820470e7909958fbc222c
description: As a default behavior, the notification messages are generated whenever a batch job gets completed.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Disable Batch Job Notifications

As a default behavior, the notification messages are generated whenever a batch job gets completed.

You can disable the notifications globally or at the batch job level. For example, you can enable notifications only for the Apply To Group, and disable for Validate & Price, and Create & Submit Orders.

1. To disable the global notifications, log in to your org.
2. In the App Launcher, select **Vlocity CMT Administrator**.
3. Select **CPQ Configuration Setup**.
4. Click the **Edit** icon next to **EnableUserNotifier**, and set its value to **False**.
5. Click **Save**.
6. To disable notifications at the batch job level, log in to your org.
7. In the App Launcher, select **Omnistudio Integration Procedure**.
8. Open the latest version of the Integration Procedure for which you want to disable notifications:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189466e111">
                  <p style="margin-bottom:0;">Batch Job</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189466e117">
                  <p style="margin-bottom:0;">Integration Procedure</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Batch Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e111 ">
                  <p style="margin-bottom:0;">Create and Submit Order</p>
                </td>

                <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e117 ">
                  <p style="margin-bottom:0;">MultiService/StartCreateAndSubmitOrders</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Batch Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e111 ">
                  <p style="margin-bottom:0;">Submit Order</p>
                </td>

                <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e117 ">
                  <p style="margin-bottom:0;">Submit OrderMultiService/StartSubmitOrders</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Batch Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e111 ">
                  <p style="margin-bottom:0;">Validate Price</p>
                </td>

                <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e117 ">
                  <p style="margin-bottom:0;">MultiService/StartValidatePrice</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Batch Job" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e111 ">
                  <p style="margin-bottom:0;">Apply to Group</p>
                </td>

                <td data-label="Integration Procedure" class="slds-cell-wrap" style="vertical-align:top;" headers="d189466e117 ">
                  <p style="margin-bottom:0;">MultiService/StartApplyToGroup</p>
                </td>

              </tr>
            </tbody>
          </table>
9. Click **Create Version**.
10. Select Start batch-job remote action. For example, StartApplyToGroupJob.
11. Click **Edit in JSON**.
12. Search **ApplyToGroupNotificationEnabled** field, and set its value to false.
13. In the **Procedure configuration**, click **Save**.
14. Click **Activate Version**.