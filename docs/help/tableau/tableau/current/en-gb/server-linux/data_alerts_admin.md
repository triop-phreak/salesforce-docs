---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed71872a698c5db601d8c84e1d3a74a75b6a6b4d88f115376fa23f66166e1540
title: Set Up for Data-Driven Alerts
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/server-linux/data_alerts_admin.md
canonical_url: https://help.tableau.com/current/server-linux/en-gb/data_alerts_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6aa69ffb518cb3c22d36fe3a84ed3924eb7840c9f79a471d07abc399157c1e82
description: Set up, manage, and fix data-driven alerts on Tableau Cloud or Tableau Server as a site administrator.
---
[Skip to main content](#main-content)

# Set Up for Data-Driven Alerts

When data reaches important thresholds for your business, data-driven alerts automatically send email notifications to key people that users specify. As a Tableau Server administrator, you set up data-driven alerts much like you do subscriptions. For information about how users create and manage these alerts, see [Send Data-Driven Alerts](https://help.tableau.com/current/pro/desktop/en-gb/help.htm#data_alerts.htm) in Tableau User Help.

**Note:** To create and receive data-driven alerts, users need access to related databases and views. [See this list of requirements](https://help.tableau.com/current/server/en-gb/subscribe_alert_access.htm) for details. If alerts are enabled for a site, any user on that site can create them except users with the Viewer role.

## Configure email for data-driven alerts

1. Complete the steps in [Configure SMTP Setup](https://help.tableau.com/current/server-linux/en-gb/config_smtp.htm) so the server can send the email.
2. While viewing a site, click Settings at the top of the browser window.
3. Under Email Settings, enter a site-specific "From" address or message footer.
    
    The "From" address and message footer of a site are also used in emails for subscriptions.
4. Click Save.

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

By default, an alert is suspended after 350 consecutive alert failures. Server administrators can configure the threshold number of alert failures before an alert is suspended. To change the threshold number of data-driven alert failures that can occur before alerts are suspended, use the [tsm configuration set](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm) option, `dataAlerts.SuspendFailureThreshold`.

This sets the threshold for the number of consecutive failed alerts necessary before suspending the alert. This is a server-wide setting. The threshold value applies to every configured data-driven alert on the server.

### Resume suspended alerts

If an alert fails enough times, you'll receive a notification email that your alert has been suspended. There are a few ways that administrators or alert owners can resume a suspended alert:

- From the Tasks > Alerts area of Tableau web pages, an ![Suspend data alerts icon.](/tableau/current/en-gb/server-linux/en-gb/Img/suspend.jpg) icon appears in the Last checked column to indicate that the alert is suspended. Select ... > Resume Alert to resume the alert.
- Click **Resume Alert** in the notification email to resume the alert. A notification will either allow you to resume the alert, or indicate that the view has changed and the alert should be deleted.
- From the Alerts panel of the affected view or workbook. To resume the alert from a view or workbook, select **Alert** to open the Alerts panel. An icon appears next to the suspended alert. Select Actions > Resume Alert on the affected alert to resume.

Alert owners will receive an email notification when the alert is working again.

## Control how often the server checks data-driven alerts

By default, Tableau Server checks every 60 minutes to confirm whether data conditions for alerts are true. If you notice performance impacts, you can customise this time interval with the [tsm configuration set](https://help.tableau.com/current/server-linux/en-gb/cli_configuration-set_tsm.htm) option, `dataAlerts.checkIntervalInMinutes`.

Regardless of the `dataAlerts.checkIntervalInMinute` setting, the server also checks alerts whenever extracts in the related workbook are refreshed. To check an alert more frequently than the setting specifies, change the extract-refresh schedule.

## Track the server's alert-checking process

In the [Background Tasks for Non Extracts](https://help.tableau.com/current/server-linux/en-gb/adminview_backgrnd_nonextract.htm) view, you can track the server's alert-checking process by looking for these tasks:

- Find Data Alerts to Check
- Check If Data Alert Condition Is True

The "Find" task limits "Check" tasks to alerts that can currently send related emails. For example, if a user has chosen an email frequency of "Daily at most", after the alert condition becomes true, the server waits 24 hours before checking the alert again.

Each "Check" task uses one server backgrounder process, loading the related view to evaluate the alert condition. If all users see the same version of a view, it loads only one time. But if users have applied filters to a view, or the data they see is limited by user-level security, the view loads once for each recipient.

## Identify and fix failing alerts

As an administrator, you can proactively identify failing alerts that users may be unaware of. To check:

1. Select Status in your site menu.
2. Select Background tasks for non-extracts.
3. From the Task dropdown menu, select Check if Data Alert is True.
4. In the far right, click Error to see a list of failing alerts.
5. Hover over the red failure icon to display a tooltip with alert details.

To determine the alert owner, look for the alert ID number in the [data\_alerts table](https://help.tableau.com/current/server/en-gb/data_dictionary.htm#data_alerts_anchor) of the Tableau Server Repository. (In the [alert management](#Manage) area of a site, you can also look for the alert name following the number, but be aware that multiple different alerts may use the same name.)

**Note:** Alert owners are automatically notified when an alert fails ten times. Administrators can customise when alert owners receive notifications. Users won’t be notified for alerts that failed prior to upgrading to Tableau Server 2018.1.

![A check data alert with information about the alert and the data alert ID highlighted.](/tableau/current/en-gb/server-linux/en-gb/Img/alert_failure.png)

Failing alerts are often caused by content changes on Tableau Server. Encourage users to recreate alerts if changes like the following occur:

- A workbook, view, or data field is removed or renamed.
- Database credentials embedded in workbooks expire.
- Data Driven Alerts require embedded credentials for Live Connections, the use of OAuth isn’t currently supported with Alerts.
- A data source becomes inaccessible.

**Tip:** To automatically get emailed when alerts fail, follow the steps in [Collect Data with the Tableau Server Repository](https://help.tableau.com/current/server-linux/en-gb/perf_collect_server_repo.htm), and connect to the "background\_jobs" table. From this table, create a custom view that includes the "Check If Data Alert Condition Is True" job name and its finish code. Then [set up a data-driven alert](https://help.tableau.com/current/pro/desktop/en-gb/data_alerts.htm) to email you whenever a finish code equals 1 (failure).