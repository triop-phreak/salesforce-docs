---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0600370c5868b47a8d784c06ef382ffe8596bcf10c69f56fa6cb2cae6571bf64
title: Enable Extract Refresh Scheduling and Failure Notification
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/schedule_enable.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/schedule_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b48149289ba9bac6ab6012c34e3b887f50790d77a2385e69ba1145679db53504
description: Enable extract refresh scheduling and failure notifications on Tableau Server.
---
[Skip to main content](#main-content)

# Enable Extract Refresh Scheduling and Failure Notification

Your publishers can schedule extract refreshes when two conditions are met:

- Tableau Server is configured to send email messages when extract refreshes fail. This is configured by a Tableau Server Manager (TSM) administrator and is on by default. For details, see [Configure Server Event Notification](https://help.tableau.com/current/server-linux/en-us/email.htm).
- The site or sites in which you want to allow publishers to schedule extract refreshes is configured to send email when the refresh fails. This is configured by a server administrator in Tableau Server and is on by default. The instructions below explain how to do this if it is not enabled.

While you’re enabling scheduling, you can decide whether also to enable sending email to owners of data sources or workbooks that are refreshed when those extract refreshes do not complete successfully. You can read more about these emails below. When you enable refresh failure notification, the owners of the content that has scheduled refreshes can opt out individually by changing their account settings.

1. Sign in to Tableau Server as a server administrator.
2. Go to the General tab of the Settings page for the site you want to configure for subscriptions:
    
    - If you have a single site, at the top the browser window, click Settings and General.
    - If you have multiple sites, select the site you want to configure and click Settings and General.
3. On the General page, do the following:
    
    - Scroll to the Manage Notifications settings and check Extract jobs.
        
        If a scheduled refresh for a particular data source fails, the email goes only to the owner of that data source, not to owners of workbooks that connect to that data source.
    - Under Embedded Credentials, select both options to let publishers embed credentials and schedule extract refreshes. (Automatic refresh schedules require embedded credentials so Tableau Server can directly access data.)
        
        **Note:** On a multi-site server, failure notifications are a site setting, and embedded credentials are a server setting. To configure embedded credentials on a multi-site server, select Manage All Sites and then Settings.

## Managing schedules from the server

In your organization it might be more appropriate to manage embedded credentials and refresh schedules centrally from the server. If you do that, you might clear the check boxes in the Embedded Credentials section described in the steps above, so that Tableau Desktop publishers do not see schedule options during publishing.

Managing schedules centrally enables you to distribute extract refresh and subscription tasks, so you can run them when most people are offline. It also enables you to oversee which credentials are embedded in connections.

## How refresh failure emails work

The email notification for a failed extract refresh lists the extract name and location on the server, gives the time of last successful refresh, the number of consecutive times the refresh has failed, and suggests the reason for the failure and possible solution.

After five consecutive failures, the refresh schedule is suspended until you or the data owner takes an action to address the cause of the failure, such as updating database credentials or a path to the original data file.

## Enable refresh failure emails for non-admins

**Note:** This option is not available for published data sources created or refreshed from Bridge.

By default, only content owners receive notifications if there is a problem refreshing an extract. However, administrators can optionally choose to receive notifications when an extract fails.

To enable email notifications when an extract fails, open the context menu (**...**) in the extract dashboard, select Extract Failure Notification, and select **Yes** to receive notifications, or **No** to stop notifications.

![Menu containing extract failure notification](/tableau/current/en-us/server-linux/en-us/Img/extract_failure_notify_menu.png "context menu")

**Note**: If the current user is an owner of the extract, the ability to opt in or out of failure notifications is not available using the context menu.

### How the last successful refresh date is determined

The last successful refresh date and time are shown when that last refresh occurred within a number of days. By default it is 14 days, and this value is set in `wgserver.alerts.observed_days`. If the number of days since the last successful refresh exceeds the number specified in this setting, the message in the email shows “not in the last _N_ days.”