---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba79881f9a8deb0314e1b27e7080b4213d0dc98c8c4f10f21d9bbacb5d09763c
title: Manage Notification Delivery Settings for Obligations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_manage_notification_delivery_settings_for_obligations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_manage_notification_delivery_settings_for_obligations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a7e904edf94e1a7421c4ddb5bbcce2bb1decba29a488ab724d0704cfa60718a
description: The CLM admin can enable or disable obligation email and in-app notifications from Notification Delivery Settings. The notification is sent for all obligation status changes.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Manage Notification Delivery Settings for Obligations

The CLM admin can enable or disable obligation email and in-app notifications from Notification Delivery Settings. The notification is sent for all obligation status changes.

You need the ObligationManagement platform license to see the Contractual Obligations and Obligation Alerts settings in Salesforce.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note By default, in-app and email notifications are enabled for both Contractual and Obligation alerts.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:40%">
          <col style="width:60%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">USER PERMISSIONS NEEDED</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">To create and define obligation notification settings:</p>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Notification, and then select **Notification Delivery Settings**.
    
    ![Obligation Alerts and Contractual Obligation notification types](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_obligation_notification_settings_2.png)
2. To send notifications when the state of obligations associated with a contract is updated due to a change in the contract’s status:
    1. In Salesforce Contracts, select the **Contractual Obligations** notification type, and select **Edit** from the dropdown.
        
        Notification Delivery Settings shows you only the notification types available for your org.
    2. Select the channels for your notification type to enable notifications, and then save your changes.
        
        To disable notifications, deselect the channels for your notification type, and then save your changes.
        
        Notification is sent to both the obligation manager and assignees with the details of the contract and the associated obligations that were impacted.
3. To send notifications when an action is performed on the obligation such as create, delete, and update:
    1. In Obligation, select the **Obligation Alerts** notification type, and select **Edit** from the dropdown.
        
        Notification Delivery Settings shows you only the notification types available for your org.
    2. Select the channels for your notification type to enable notifications, then save your changes.
        
        The obligation manager receives notifications only when the obligation status changes.
        
        To disable notifications, deselect the channels for your notification type, and then save your changes.