---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 878c8b8ab7a13e2aba1faf1bafb521be0dd86bebe0b5def2025220c9c915ec9c
title: Set Up for Data-Driven Alerts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/data_alerts_admin.md
canonical_url: https://help.tableau.com/current/online/en-gb/data_alerts_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46003f0f9ef6e604faad6206dd45015533f8e1248108d75eb88f5f7d68d82ce7
description: Set up, manage, and fix data-driven alerts on Tableau Cloud or Tableau Server as a site administrator.
---
[Skip to main content](#main-content)

# Set Up for Data-Driven Alerts

When data reaches important thresholds for your business, data-driven alerts automatically send email notifications to key people that users specify. As a Tableau Cloud administrator, you set up data-driven alerts much like you do subscriptions. For information about how users create and manage these alerts, see [Send Data-Driven Alerts](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#data_alerts.htm) in Tableau User Help.

## Manage all data-driven alerts in a site

1. At the top of the browser window, click Tasks, and then click Alerts.
2. Select any alerts you want to update.
3. From the Actions menu, do any of the following:
    
    - Add or remove yourself as a recipient.
    - Edit alerts to change data thresholds, delivery schedules, and the full list of recipients.
    - Change alert ownership to different users, or delete alerts.

## Disable data-driven alerts for a site

Data-driven alerts are supported for all sites by default, but administrators can disable them for specific sites.

1. While viewing a site, click Settings on the left-side navigation pane.
2. Under Data-Driven Alerts, untick Let users create alerts and receive alert emails.
3. Click Save.

## Suspend data-driven alerts

### Resume suspended alerts

If an alert fails enough times, you'll receive a notification email that your alert has been suspended. There are a few ways that administrators or alert owners can resume a suspended alert:

- From the Tasks > Alerts area of Tableau web pages, an ![Suspend data alerts icon.](/tableau/current/en-gb/online/en-gb/Img/suspend.jpg) icon appears in the Last checked column to indicate that the alert is suspended. Select ... > Resume Alert to resume the alert.
- Click **Resume Alert** in the notification email to resume the alert. A notification will either allow you to resume the alert, or indicate that the view has changed and the alert should be deleted.
- From the Alerts panel of the affected view or workbook. To resume the alert from a view or workbook, select **Alert** to open the Alerts panel. An icon appears next to the suspended alert. Select Actions > Resume Alert on the affected alert to resume.

Alert owners will receive an email notification when the alert is working again.

## Identify and fix failing alerts

As an administrator, you can proactively identify failing alerts that users may be unaware of. To check:

1. Select Status in your site menu.
2. Select Background tasks for non-extracts.
3. From the Task dropdown menu, select Check if Data Alert is True.
4. In the far right, click Error to see a list of failing alerts.
5. Hover over the red failure icon to display a tooltip with alert details.

To determine the alert owner, look for the alert ID number in the [data\_alerts table](https://help.tableau.com/current/server/en-gb/data_dictionary.htm#data_alerts_anchor) of the Tableau Cloud Repository. (In the [alert management](#Manage) area of a site, you can also look for the alert name following the number, but be aware that multiple different alerts may use the same name.)

**Note:** Alert owners are automatically notified when an alert fails ten times. Administrators can customise when alert owners receive notifications.

![A check data alert with information about the alert and the data alert ID highlighted.](/tableau/current/en-gb/online/en-gb/Img/alert_failure.png)

Failing alerts are often caused by content changes on Tableau Cloud. Encourage users to recreate alerts if changes like the following occur:

- A workbook, view, or data field is removed or renamed.
- Database credentials embedded in workbooks expire.
- Data Driven Alerts require embedded credentials for Live Connections, the use of OAuth isn’t currently supported with Alerts.
- A data source becomes inaccessible.