---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f482a828d2bd8501ff9fe31cdf3fa2347ef0d7f108092c664132ff466a308642
title: Enable Refresh Failure Notification
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/to_refresh_enable_emails.md
canonical_url: https://help.tableau.com/current/online/en-gb/to_refresh_enable_emails.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e49cab44dbf0dd17f6b74baaa118150542e5f0222dd5ce3005e17c774c3e075
description: Enable refresh failure notification emails for content owners.
---
[Skip to main content](#main-content)

# Notify Owners When Extract Refreshes Fail

A scheduled extract refresh can fail to complete for a variety of reasons, such as outdated embedded credentials or file path. For scheduled refreshes that run directly from Tableau Cloud, after a refresh has failed five consecutive times, Tableau Cloud suspends the schedule until a site admin or the data source owner takes an action to address the cause.

A site admin can enable Tableau Cloud to send email to the owner of a data source when its scheduled extract refresh does not complete successfully. The data source owner can then opt out individually in their account settings.

The email contains the following information:

- Extract or workbook name.
- The date and time of the last successful refresh. Or, if the last refresh was longer than 14 days ago, the email shows “not in the last _N_ days”.
- The number of consecutive times the refresh has failed.
- A suggested action to take to address the cause of the failure, such as updating embedded credentials or a file path, and a link to Tableau Cloud to take the action.

When receiving email about data sources refreshed by Tableau Bridge, there will be some differences. For more information, see [Differences for Tableau Bridge refreshes](#sync)later in this topic.

## Enable refresh failure emails

As a site admin, you have the ability to enable (or disable) refresh failure emails for your site using the procedure below.

1. Sign in to Tableau Cloud as a site admin and click Settings.
2. Under Manage Notifications, select or clear the tick boxes to allow or disable notifications for all your site users.

If you enable refresh failure emails, individual users can opt out of receiving refresh failure emails in their individual account settings.

## Refresh failure emails for content owned by others

**Note:** This option is not available for published data sources created or refreshed from Bridge.

By default, only content owners receive notifications if there is a problem refreshing an extract. However, other users can also choose to receive notifications when an extract refresh fails.

If another user wants to enable email notifications when an extract fails, they open the context menu (**...**) in the extract dashboard, select Extract Failure Notification, and select **Yes** to receive notifications, or **No** to stop notifications.

![Menu containing extract failure notification](/tableau/current/en-gb/online/en-gb/Img/extract_failure_notify_menu.png "context menu")

**Note**: If the current user is an owner of the extract, the ability to opt in or out of failure notifications is not available using the context menu.

## Differences for Tableau Bridge refreshes

For data sources that are refreshed through Tableau Bridge, notifications will vary. For more information, see [Manage Alerts for Tableau Bridge](https://help.tableau.com/current/online/en-gb/to_bridge_alerts.htm).