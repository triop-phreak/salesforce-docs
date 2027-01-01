---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fb44740ff82d5a8e2b07699b5721d49b789bf80f1546412491ea4c10efba9bb7
title: Manage Product Limits Threshold Alerts and Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_product_limits_alerts_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alerts_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b52290241b7e0c26f2d5a19782355aa6fc5d125cf19dac810b6d573287bc5bc
description: Create a scheduled flow to create alerts and notify specific users when Product Limits utilization crosses specified thresholds.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Manage Product Limits Threshold Alerts and Notifications

Create a scheduled flow to create alerts and notify specific users when Product Limits utilization crosses specified thresholds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not available in: Sandboxes</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17265e68">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To access Product Limits:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">View Product Limits or System Administrator profile</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To edit process automation settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To activate or modify a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">Manage Flow</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To run a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To view notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">To create and edit notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17265e68 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

The Create Product Limit Alerts invocable action is the heart of the flow, acting as the main engine for alert creation. The action monitors your product usage based on the thresholds that you’ve established, whether you stick with the default 80% and 100%, or set your own. The action then outputs the alert IDs that the rest of the flow requires to send out notifications.

The Utilization Alert (TenantConsumptionAlert) object serves as the system of record for the alert. It acts as an audit trail for historical purposes and deeper analysis. You can query its fields for auditing, debugging, and building custom reporting and automation. When the scheduled flow creates a record here, it initiates the notification process.

Before you begin, prepare to build the flow:

- Decide which product limits you want to monitor.
- Set the default workflow user to run the schedule-triggered flows.
- Determine who is going to receive notifications.
- Create the custom notification type.

## Decide Which Product Limits to Create Alerts For

See [Track Product Limits Utilization](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits.htm&release=264.0.0&type=5 "Track your product limits in Digital Wallet to stay on top of your usage and proactively plan for your organization's capacity needs. Product Limits provides a single view of your purchased allowances and utilization, helping you manage overall product limits consumption.") for information about which product limits we track.

## Set the Default Workflow User in Process Automation Settings

Because the Product Limits flow is schedule-triggered, you must define a default workflow user to run the flow. If the user who created the automation is no longer active, the specified default workflow user is associated with the actions that the automation runs.

If you haven’t yet defined the default workflow user, you see this warning message when you attempt to save the flow:

```
For scheduled trigger flow, specify the default workflow user in your org's process automation settings.
```

Be sure to select an active user who has a verified email address. See Salesforce Help: [Identify Your Salesforce Org’s Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&language=en_US&type=5) for details.

## Create a Custom Notification Type

Create a custom notification type so that the flow can notify users when an alert triggers.

To create the custom notification, see Salesforce Help: [Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&language=en_US&type=5). Be sure to indicate Product Limits Threshold Alert Triggered for the custom notification name.

Mobile app notifications require extra configuration. Be sure that **Mobile Apps** is enabled for the appropriate mobile phone operating systems in the Notification Delivery Settings setup page.

When building the flow, it requires the custom notification type ID. After you create the notification, click its name, then copy the notification ID from the URL.

Example: …/lightning/setup/CustomNotifications/`0ERKZ0000000NcX4CU`/detail

For more information, see:

- Salesforce Help: [Manage Notification Delivery Settings](https://help.salesforce.com/s/articleView?id=platform.notif_builder_delivery_settings.htm&language=en_US&type=5)
- Salesforce Help: [Control Access and Security for the Salesforce Mobile App](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_security.htm&language=en_US&type=5)

## Determine Who Receives Notifications

The flow identifies notification recipients by their internal Salesforce ID (005x). We recommend collecting the IDs for all intended recipients so that you have the IDs readily available when building the flow.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-wallet-264-0-0-production-enus/17e67b17-a5f2-44b3-9fbc-8d912a74896c/images/icon_important.png)

Important User IDs are personally identifiable information (PII). Safeguard any list that you create, and follow your organization's PII retention and privacy policies.

To find a user’s ID:

1. From Setup, find and select **Users**.
2. Click the link for the user’s full name.
3. In the URL, find the user ID.
    
    ManageUsers/page?address=%2F`005RZ000004OmEs`%3...
4. Copy the ID to a document or table.
5. Repeat until you collect all the required user IDs.
    
    If you want to be notified, be sure to gather your user ID.

 
| Notification Recipient | User ID |
| --- | --- |
| Emily Smith | 005RZ000004OmEs |
| Juan Valdez Perez | 005RZ000004OmJv |
| Dileep Mehta | 005RZ000004OmDm |

Now, you’re ready to build the Product Limits flow.

- **[Create the Product Limit Alerts Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits_alert_flow.htm&release=264.0.0&type=5)**  
    Create a scheduled flow to monitor product limits and send custom notifications when usage thresholds are crossed.

#### See Also

- [Track Product Limits Utilization](https://help.salesforce.com/s/articleView?id=xcloud.wallet_product_limits.htm&release=264.0.0&type=5 "Track your product limits in Digital Wallet to stay on top of your usage and proactively plan for your organization's capacity needs. Product Limits provides a single view of your purchased allowances and utilization, helping you manage overall product limits consumption.")
- [_Salesforce Help_: Create a Desktop or Mobile Notification](https://help.salesforce.com/s/articleView?id=platform.notif_builder_custom_type.htm&language=en_US)
- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)
- [_Salesforce Help_: Digital Wallet Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet.htm&language=en_US)