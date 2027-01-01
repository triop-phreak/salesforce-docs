---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3bee53c268f895f447aec0f089b86d2962ed9232407edc1dee00a1190935f0bb
title: Subscribe to Get Report Notifications in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/reports_notifications_home.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.reports_notifications_home.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f80d1abab5b733b3eef085d4a9611ac3866cac8227496a10a4af660925f72c47
description: In Salesforce Classic, subscribe to a report to receive report notifications periodically when the metrics you care about most meet certain conditions. Set the conditions that trigger notification, and specify if you want to be notified via Salesforce app notifications, Chatter, or email.
products:
  - Cross Cloud
release: "264"
---
# Subscribe to Get Report Notifications in Salesforce Classic

In Salesforce Classic, subscribe to a report to receive report notifications periodically when the metrics you care about most meet certain conditions. Set the conditions that trigger notification, and specify if you want to be notified via Salesforce app notifications, Chatter, or email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Platform</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14662e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14662e82 ">To subscribe to reports in Salesforce Classic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14662e82 ">Run Reports</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14662e82 ">To enable or disable Salesforce Classic report
              notification subscriptions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14662e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

For example, you could subscribe to an open-issue report and get notified every morning if there are over 20 open issues. You can subscribe to notifications for up to five reports.

Watch a demo: [![Watch video demo icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/resources-global/_corporate/images/play_btn.png) Report Notifications (Salesforce Classic)](https://salesforce.vidyard.com/watch/300zYkjGbx3jEbfrTelBrw)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_note.png)

Note Report Notifications doesn’t appear as an available option for unsaved reports. Save the report before subscribing to it.

Personal Report Notifications aren’t related to the Schedule Future Runs feature, which enables you to email reports at specified times without specifying conditions. To schedule emailed reports, select **Schedule Future Runs** from the Run Report dropdown menu.

1. On the Report Run page, click **Subscribe**.
2. On the Report Subscription page, choose whether to be notified each time conditions are met or only the first time.
3. Specify each condition in three parts: aggregate, operator, value.
    
    For example, trigger notifications whenever the sum of amount is less than $1 million.
    
    - Aggregate is the metric that’s the basis of your condition. It can be Record Count, Average Amount, Smallest Amount, Largest Amount, or Sum of Amount.
    - Operator is the basis of comparison, such as Equal, Not Equal, Greater Than, and so on.
    - Value is the number that you want the aggregate compared to.
    
    Your conditions are evaluated when the report is run. If all conditions are met (up to five conditions per report), notifications are sent,
4. Schedule how often (every weekday, daily, or weekly) and when to evaluate for your conditions.
    
    For example, run the report every weekday at 7 a.m.
5. Select one or more notification types.
    
    - Send a Salesforce in-app notification
    - Post to Chatter
    - Send an email notification
    - Execute a custom Apex action, such as creating tasks or escalating cases
        
        For more information about developing a custom Apex class, see the [Apex Developer Guide](https://developer.salesforce.com/docs/platform/apex/guide/).
6. Make sure that the subscription is active if you’re ready to start receiving notifications.
7. To schedule the notifications, click **Save**.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/images/icon_example.png)

Example

A report is scheduled to be run every weekday at 7 a.m. If the sum of the amount is less than 1,000,000, a Salesforce app notification is sent and a Chatter post is made.

![Report Subscription page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-analytics-264-0-0-production-enus/42ca4596-60be-4050-9813-039811d6b678/analytics/images/rd/analytics_notifications.png)

#### See Also

- [Schedule Reports in Salesforce Classic](https://help.salesforce.com/s/articleView?id=analytics.reports_schedule_overview.htm&release=264.0.0&type=5 "You can set up a report to run itself daily, weekly, or monthly and send the results automatically to the people who need them. That way, you don’t have to remember to log in and do it yourself.")