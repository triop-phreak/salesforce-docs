---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e2ecf166cc562676d5f605c8180cb0c163576f5e3a1f38fc916e409bc080f1d
title: Record Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_record_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_record_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c17465f4a0c6a7a0adf7771275b217834d24f1225fdf0ac6af7918e8b751f92c
description: Alert your agents to changes in client records that require action. Using Record Alerts, agents can scan records for notifications that show information from your core banking system or from alerts that are stored in Salesforce.
products:
  - Financial Services
release: "264"
---
# Record Alerts

Alert your agents to changes in client records that require action. Using Record Alerts, agents can scan records for notifications that show information from your core banking system or from alerts that are stored in Salesforce.

Record alerts help agents decide what needs attention now or soon. For example, if an agent sees a low balance alert on the financial account that funds withdrawals, the agent can notify the client to transfer funds and avoid overdrafts. Agents can snooze alerts for later and dismiss them.

Create custom severity values for record alerts. Group similar record alerts by creating record alert categories. With Business APIs, aggregate and show alerts for financial account transactions, financial accounts, and person accounts in a hierarchical view.

If you are a Financial Services Cloud user, you can use the Financial Services Cloud permissions for Record Alerts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d290885e43">Task</th>
        <th class="slds-cell-wrap" scope="col" id="d290885e46">User Permissions</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Task" headers="d290885e43">To use the Record Alerts data model and admin setup:</td>
        <td class="slds-cell-wrap" data-label="User Permissions" headers="d290885e46">
          <p>Financial Services Cloud Extension OR Financial Services Cloud Foundations OR FSC Sales
            OR FSC Service</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Task" headers="d290885e43">To user Data Consumption Framework for Record Alerts:</td>
        <td class="slds-cell-wrap" data-label="User Permissions" headers="d290885e46">FSCAlertFramework AND FSCServiceExcellence</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Task" headers="d290885e43">To configure a Record Alert expression set using Business Rules Engine:</td>
        <td class="slds-cell-wrap" data-label="User Permissions" headers="d290885e46">Rule Engine Designer permission set AND Access Record Alerts for Business Rules
          Engine permission AND Financial Services Cloud Foundations OR Financial Service Cloud EUOZ
          OR Financial Services Cloud Extension</td>
      </tr>
    </tbody></table>

## Explore and Learn

Watch this video to understand how Record Alerts works for Financial Services Cloud.

If you aren’t able to watch the view in full screen, open the video on a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/play_btn.png)Record Alerts for Financial Services Cloud](https://salesforce.vidyard.com/watch/yPLTp6fjajpWH4XPcd2CG8).

To set up Record Alerts and create alerts from Salesforce objects, see [Record Alerts](https://help.salesforce.com/s/articleView?id=ind.record_alerts.htm&language=en_US).