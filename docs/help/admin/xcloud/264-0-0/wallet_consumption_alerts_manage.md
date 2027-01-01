---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fe8da4908d0f53a3c5cdd455ab64a81a3e40073ac213cdf2b0f4741896f26dc
title: Manage Consumption Threshold Alerts and Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/wallet_consumption_alerts_manage.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_manage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ebbb934ef57d06ac3e1c08cab2ac4bce17ac52168b45b8a040b50a570844bdd
description: Configure Digital Wallet Consumption Threshold Alerts flow to get a usage notification when your org’s usage exceeds specified thresholds.
products:
  - Cross Cloud
  - Data 360
release: "264"
---
# Manage Consumption Threshold Alerts and Notifications

Configure Digital Wallet Consumption Threshold Alerts flow to get a usage notification when your org’s usage exceeds specified thresholds.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1599e36">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">To access Consumption Cards:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">View Consumption</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">To activate or modify a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">Manage Flow</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">To run a flow:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">Run Flows</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">To view notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">View Setup and Configuration</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">To create and edit notification types: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1599e36 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

## Verify Default Workflow User

Be sure that the Default Workflow User isn’t set to the Integration User. See Salesforce Help: [Identify Your Salesforce Org’s Default Workflow User](https://help.salesforce.com/s/articleView?id=platform.workflow_defaultuser.htm&language=en_US&type=5) for details on how to verify this setting.

## Determine the Notification Recipients

You determine who receives consumption alerts notifications. By default, the Consumption Thresholds Alerts flow sends notifications to user who are assigned the **System Administrator** profile. If your organization doesn’t use this profile, you can easily swap it for the appropriate profile. You can also modify the flow to send notifications to users assigned to a specifc permission set or who belong to a public group.

  
| Notification Recipients | When to Use It | Learn More |
| --- | --- | --- |
| Profile (default) | Use when the alert recipients are everyone assigned a specific profile, such as `System Administrator`. To notify only users who are assigned to the System Administrator profile, no flow modifications are required. This method is best when your alert audience aligns cleanly with an existing profile. | [Configure and Activate the Consumption Threshold Alerts Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5 "Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements.") |
| Permission set | Use when the alert audience is all members assigned to a specific permission set, for example, Data Cloud User. Requires modifying the notification flow to look up the permission set, its assignments, and the corresponding users. | [Send Notifications to Users with a Permission Set](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm&release=264.0.0&type=5) |
| Public group | Use when your alert audience doesn't map to a profile or permission set. A public group enables you to create a curated list of members. Ideal for cross-functional groups, for example, account executives, finance managers, or operations leads. This option requires modifying the notification flow to look up the group and its members. | [Send Notifications to Users in a Public Group](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm&release=264.0.0&type=5) |

## What’s Next?

- You’re ready to get started. Go to [Configure and Activate the Consumption Threshold Alerts Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5 "Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements.").
- You’d like to better understand the flow’s logic. Keep reading.

## Understand the Flow’s Basic Logic

Before you activate or customize the Consumption Threshold Alerts flow, it helps to understand the logic it runs on: when notifications fire, how often, and what stops them.

The TenantConsumptionAlert object serves as the system of record for the alert. It acts as an audit trail for historical purposes and deeper analysis. You can query its fields for auditing, debugging, and building custom reporting and automation. When the scheduled flow creates a record here, the Create Consumption Alert action handles both creating the alert record and sending the notification. This flow uses two flow core actions, Compute Consumption (retrieves org usage against active entitlements) and Create Consumption Alerts (evaluates usage against configured thresholds to trigger notifications). Retrieving usage data doesn't consume Data Cloud credits, but the flow does count toward your org's standard flow limits.

By default, active entitlements are evaluated against seven percentage tiers: 50%, 70%, 80%, 85%, 90%, 95%, and 100%. Alert trigger under the following conditions:

Standard Alerts (50%–95%)

Recipients receive a single notification when each threshold is crossed. The flow remains silent until usage climbs to the next configured threshold.

Critical Threshold (100%)

Reaching 100% consumption transitions behavior from single alerts to a recurring notification until usage drops below 100% (for example, by purchasing additional capacity). Notifications are sent daily, by default, unless you configured the flow to use a different schedule.

Threshold Resets

When the flow recognizes that current usage is below a previously crossed tier, it clears that TenantConsumptionAlert record so that future crossings of that tier trigger the alert again. This reset happens the next time the flow is run. For example, if an 80% alert triggers at 82% usage, purchasing extra capacity that lowers usage to 52% resets the tier. A new 80% alert is triggered if usage rises above 80% again.

- **[Configure and Activate the Consumption Threshold Alerts Flow](https://help.salesforce.com/s/articleView?id=xcloud.wallet_consumption_alerts_create.htm&release=264.0.0&type=5)**  
    Quickly configure consumption thresholds alerts using the provided Consumption Threshold Alerts template. Alerts trigger only for consumption cards with active entitlements.
- **[Change Who Gets Consumption Threshold Alerts](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_who_gets_threshold_alerts.htm&release=264.0.0&type=5)**  
    By default, the Digital Wallet Consumption Threshold Alerts flow sends notifications to all users who are assigned the System Administrator profile. However, you can change the flow behavior to send notifications to users who belong to a public group or are assigned a specific permission set.
- **[Change a Percentage Threshold for all Cards](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_percentage_threshold_all_cards.htm&release=264.0.0&type=5)**  
    Learn how to change a usage threshold your org has to reach before the Consumption Threshold Alerts flow sends notifications.
- **[Change a Consumption Threshold for a Specific Card](https://help.salesforce.com/s/articleView?id=xcloud.wallet_change_threshold_specific_card.htm&release=264.0.0&type=5)**  
    Learn how to configure the Digital Wallet Consumption Threshold Alerts flow to only send notifications when a specific card reach a certain usage threshold.
- **[Configure Slack Notifications about Consumption Thresholds](https://help.salesforce.com/s/articleView?id=xcloud.wallet_enable_slack_notifications.htm&release=264.0.0&type=5)**  
    Configure Digital Wallet Consumption Threshold Alerts flow to send notifications about your org's usage to Slack.

#### See Also

- [_Salesforce Help_: Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&language=en_US)
- [_Salesforce Help_: Digital Wallet Actions](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_actions_wallet.htm&language=en_US)
- [_Object Reference_: TenantConsumptionAlert](https://developer.salesforce.com/docs/atlas.en-us.sfFieldRef.meta/sfFieldRef/salesforce_field_reference_TenantConsumptionAlert.htm)
- [_Apex Reference_: sfdw namespace](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_namespace_sfdw.htm)