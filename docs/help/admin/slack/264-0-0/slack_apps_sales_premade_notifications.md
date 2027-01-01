---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a793ce17f2bdd667cfbbff90190a57fc22e03bf2d18b15f74fda97a1b48bf225
title: Activate Sales Cloud for Slack Notifications​​ in Flow Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_apps_sales_premade_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_premade_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2772210b9a340d82161649f8a4ca8e6484642fcc927af77f8401a7cf973e3129
description: After you choose the Sales Cloud for Slack notifications that you want to set up for your users, here’s how you activate them in Flow Builder.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Activate Sales Cloud for Slack Notifications​​ in Flow Builder

After you choose the Sales Cloud for Slack notifications that you want to set up for your users, here’s how you activate them in Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27655e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27655e27 ">To duplicate and save a flow in Flow Builder: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27655e27 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note Avoid changing Sales Cloud for Slack flows when you save a copy of the templates during notification setup. Editing a flow setting can prevent a notification from firing, or cause the notification text to mismatch the notification behavior. However, the feed channel flow Deals to Watch is customizable.

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. In the Flows list view, click the flow to view its template.
    
    Remember not to change notification flows, except for the Deals to Watch flow. You can change the Probability field percentage and the Amount field number to make those notification triggers useful for your company. The default probability trigger is greater or equal to 50, and an amount trigger is greater than $0.
3. Click Save As to save a copy of the flow that you can use.
    
    Use a name and description that helps you remember which notification the flow is for. Otherwise it can get lost easily! We recommend using the same name as provided in the template so your flows are easy to find again.
4. From the flow that you saved, click Activate.
5. If setting up the Send Slack Reminder When Opportunity Next Step is Unchanged notification, you must enable [Opportunity Field History](https://help.salesforce.com/s/articleView?id=sales.opp_history.htm&type=5&language=en_US). Enabling Opportunity Field History triggers the notification for the opportunity Next Step field and sent to users. You can enable opportunity field history from the [Object Manager](https://trailhead.salesforce.com/en/content/learn/modules/setup-quick-look/learn-to-use-setup-and-the-object-manager). Go to the Opportunity page and click the **Fields & Relationships** tab. Then click **Set History Tracking**. Last, enable Opportunity Field History for the opportunity Next Step field.

All reminders that you activated are now set up for app users. Reminders are sent directly to users in the Message tab of the Sales Cloud for Slack app.

If you’re setting up feed channel or sales channel notifications, keep following along to fully enable those features for users.

#### See Also

- [Guide Users Through Your Business Processes with Flow Builder](https://trailhead.salesforce.com/en/content/learn/modules/business_process_automation/flow?trail_id=automate_business_processes)