---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ab587c8155a8eba5774d034aa0589e126490dae9517fd8295cd1ebfdedd816f4
title: Customize the Deals to Watch Feed Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_customize_deals_to_watch.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_customize_deals_to_watch.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d528fe0721ed6ae9da6897840baf9e7e3688090cbb279db7a5b89a111079f62
description: The deals to watch feed channel notifies members when a Salesforce opportunity within a certain probability and amount range is created or updated. Salesforce admins can customize the probability percentage and range that triggers notification. Customize which opportunity changes trigger feed channel notifications using Flow Builder.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Customize the Deals to Watch Feed Channel

The deals to watch feed channel notifies members when a Salesforce opportunity within a certain probability and amount range is created or updated. Salesforce admins can customize the probability percentage and range that triggers notification. Customize which opportunity changes trigger feed channel notifications using Flow Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10681e27">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10681e27 ">To open and edit a flow in Flow Builder: </td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10681e27 ">Manage Flow</td>
          </tr>
        </tbody>
      </table>

By default, the Deals to Watch flow sends notifications when an opportunity is created or updated with a probability greater or equal to 50 and an amount greater than $0.

1. From Setup, go to Flows.
2. Open the Send Slack Notification When template, and save it with a unique name.
3. Save the flow, and activate it.
4. Open the activated flow, and click **Start**.
5. To edit the Probability and Amount triggers, in the Object: Opportunity section, click **Edit**.
6. Under Set Entry Conditions, specify the probability and the amount. .
    
    For example, your company wants to stay on top of opportunities that have at least a 70% probability of closing and bring in $100,000 or more.
    
    The Probability field is updated when an opportunity’s Stage value changes, even if the field is marked as read only on your page layout. Users with edit access to the Probability field can override the value.
7. For the Configure Trigger, we recommend leaving **A record is created or updated** selected. Doing so ensures that notifications are sent for newly created opportunities that start later stages, which also causes the Probability field to start at a higher percentage.

#### See Also

- [Activate Sales Cloud for Slack Notifications​​ in Flow Builder](https://help.salesforce.com/s/articleView?id=slack.slack_apps_sales_premade_notifications.htm&release=264.0.0&type=5 "After you choose the Sales Cloud for Slack notifications that you want to set up for your users, here’s how you activate them in Flow Builder.")