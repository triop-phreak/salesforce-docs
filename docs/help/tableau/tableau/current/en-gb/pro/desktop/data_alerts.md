---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 467075f14c47cfcd747b062170aca3a4e5cf117ff587fd0baead0fb3c19d952b
title: Send Data-Driven Alerts from Tableau Cloud or Tableau Server
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/data_alerts.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/data_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7705a0431129579071eca1b39a6e5213972a833eb07fb7ca203de4fd08f38a9
description: Create and manage data-driven alerts that notify people when data crosses thresholds.
products:
  - Tableau Server
  - Tableau Cloud
---
[Skip to main content](#main-content)

# Send Data-Driven Alerts from Tableau Cloud or Tableau Server

When data reaches important thresholds for your business, data-driven alerts automatically send notifications to key people you specify. Data alerts can be sent as an email or as a notification either in your Tableau site or in a connected Slack workspace through the Tableau for Slack application. You can set data-driven alerts on dashboards and views, but not story points.

For time-based charts, use [relative date filters](https://help.tableau.com/current/pro/desktop/en-gb/filtering.htm#Filter) so people automatically receive alerts as new data appears. If you don't own the content, ask the author to make this change.

## Create a data-driven alert

1. Select a continuous numeric axis of any chart other than a Gantt chart or map. (Numeric bins and discrete numeric axes aren't supported.)
2. Select Create from the Alerts side panel.
3. In the view, a red line shows where the threshold falls relative to your current data.
    
    ![The Create Alert dialog, with fields for configuring alerts and a tick box to make alerts visible to others. Fields include Condition, Threshold, Subject, When the condition is true, send alert and Recipients.](/tableau/current/en-gb/pro/desktop/en-gb/Img/alert_dialog_small.png)
4. Specify the email subject line, schedule and recipients. Select Make visible to others if you'd like others users to see your alert and add themselves to it For more information, see [Add yourself to an existing data-driven alert](#Add).
5. Click Create Alert.

## Add yourself to an existing data-driven alert

Anyone with access to a view can see alerts created by others. Select the alert to see its details, including its threshold, schedule and notification frequency. Add yourself to the alert by selecting Add Me.

![Add Me button highlighted next to the data alert for dashboard one.](/tableau/current/en-gb/pro/desktop/en-gb/Img/alert-addme.png)

## Manage your data-driven alerts

You can manage alerts from the [My Content](https://help.tableau.com/current/pro/desktop/en-gb/qs_content_page.htm#YourContent) area of Tableau web pages, but doing so directly from alert emails can be quicker. Click the links below the image to manage all your alerts, or add or remove yourself from the emailed alert. If you're the alert owner, click Edit this alert to change alert settings such as threshold, schedule and recipients.

**Tip:** To add recipients to an alert you don't own, you can forward an alert email and ask people to click Add me to this alert, or ask them to select Add Me from the Alert side panel.

![An alert email with options highlighted to manage alerts.](/tableau/current/en-gb/pro/desktop/en-gb/Img/alert_email.png)

If you are an owner of an alert, you also can manage that alert through the Actions menu from the Alerts side panel of the dashboard or view.

## Manage your alert notifications

You can receive data-driven notifications as emails in your Tableau site and in a connected Slack workspace through the Tableau for Slack app. For more information, see [Change Notification Settings](https://help.tableau.com/current/pro/desktop/en-gb/useracct.htm#change-notification-settings) and [See Tableau notifications in Slack](https://help.tableau.com/current/pro/desktop/en-gb/slack_tableau.htm).

## Fix failing data-driven alerts

Alerts can sometimes fail, usually for these reasons:

- Temporary connectivity issues. In this case, the alert will fix itself.
- A data source has been removed
- Credentials to data have expired
- The workbook or sheet that the alert was created on has been removed.

If an alert fails, you'll receive a notification email that tells you which alert failed and when, with a link to your site to fix the problem.

To fix a failing alert if you're the alert owner, click Edit this alert to change alert settings such as threshold, schedule and recipients. A warning will appear to tell you if the workbook or sheet that your alert was created on has been removed.

You'll receive an email notification when the alert is working again.

## Resume or delete suspended data-driven alerts

If an alert fails enough times, you'll receive a notification email that your alert has been suspended. There are a few ways to resume a suspended alert if you're an alert owner or administrator:

- From the My Content area of Tableau web pages, an icon appears in the Last checked column to indicate that the alert is suspended. Select ... > Resume Alert to resume the alert.
- Click **Resume Alert** in the notification email to resume the alert. A notification will either allow you to resume the alert, or indicate that the view has changed and the alert should be deleted.

You'll receive an email notification when the alert is working again.