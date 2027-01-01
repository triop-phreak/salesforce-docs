---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6754df932de3cdf86dd508a89601fcc51c70039d81f1d6a08318f89d69bd8b44
title: Sales Cloud for Slack Notification Flows Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_app_sales_notifications_flow_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_app_sales_notifications_flow_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f15f21791dbf403ad797f641f4626a5f16200fd1fa07ddbdd9bdfe79092b9b
description: Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Sales Cloud for Slack Notification Flows Reference

Sales Cloud for Slack notifications are sent using Flow Builder. When you turn on Sales Cloud for Slack, we add a flow to Salesforce for each Sales Cloud for Slack notification. First, review the available notifications and choose the ones that you want to activate for your Sales Cloud for Slack users. Next we show you how to activate the flows that you chose.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_important.png)

Important Check for updates to flows regularly, because flows you use sometimes require cloning and reactivating to take advantage of updates.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7737e41">
            <p style="margin-bottom:0;">Flow Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7737e47">
            <p style="margin-bottom:0;">Trigger</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d7737e53">
            <p style="margin-bottom:0;">Where Notifications Are Sent</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notification for Approaching Opportunity Close Date</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p style="margin-bottom:0;">The close date for an opportunity that you own is in 7 days. </p>
          </td>

          <td data-label="Where Notifications Are Sent" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d7737e53 ">
            <p style="margin-bottom:0;">Reminders are sent to the Sales app Messages tab. Only the user who owns the record sees
              the reminder. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notification When Opportunity Next Step is Unchanged</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p>The next step for an opportunity that you own hasn’t been changed in 30 days. </p>
            <p style="margin-bottom:0;">If setting up the notification Send Slack Reminder When Opportunity Next Step is
              Unchanged, you must enable <a href="https://help.salesforce.com/s/articleView?id=sales.opp_history.htm&amp;type=5&amp;language=en_US" target="_blank">Opportunity Field History</a> for the opportunity Next Step field.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notification When Opportunity Stage is Unchanged</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">The stage for an opportunity that you own hasn’t been changed in 30 days. </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notification for Opportunity Changes</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p style="margin-bottom:0;">Someone updated an opportunity amount, close date, or stage.</p>
          </td>

          <td data-label="Where Notifications Are Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e53 ">
            <p style="margin-bottom:0;">Sales channels that include opportunity records.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Notify in Slack When Child Opportunity is Created</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p style="margin-bottom:0;">Someone created a child opportunity for the opportunity linked to a sales channel.</p>
          </td>

          <td data-label="Where Notifications Are Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e53 ">
            <p style="margin-bottom:0;">Sales channels that include the parent opportunity.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notifications for Deals Won</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p style="margin-bottom:0;">Someone updated a field on an opportunity with a probability equal to 100.</p>
          </td>

          <td data-label="Where Notifications Are Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e53 ">
            <p style="margin-bottom:0;">Deals Won feed channels.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Flow Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e41 ">
            <p style="margin-bottom:0;">Send Slack Notifications for Deals to Watch</p>
          </td>

          <td data-label="Trigger" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e47 ">
            <p>Someone created or updated a field on an opportunity that has a probability greater or
              equal to 50, and an amount greater than $0. </p>
            <p style="margin-bottom:0;">The Deals to Watch notification flow is customizable from Flow Builder. Change the
              Probability field percentage and the Amount field number to make those notification triggers
              useful for your company. </p>
          </td>

          <td data-label="Where Notifications Are Sent" class="slds-cell-wrap" style="vertical-align:top;" headers="d7737e53 ">
            <p style="margin-bottom:0;">Deals to Watch feed channels</p>
          </td>

        </tr>
      </tbody>
    </table>