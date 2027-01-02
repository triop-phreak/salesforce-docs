---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26b9d84bce31f0bbe31898606492c11494bfa3c262ac3120a6d9511988293720
title: Set Up a Site for Subscriptions
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/subscribe.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/subscribe.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a7304181bbdb97aa4f2f2da1b1e320af56c08d22df9fbb2b92c9af8118a6ce79
description: Set up a Tableau Server site for view and workbook subscriptions.
---
[Skip to main content](#main-content)

# Set Up a Site for Subscriptions

When users subscribe to a workbook or view, a snapshot of the view is emailed to them on a scheduled basis, so they can see the latest updates without having to sign into Tableau Server. Administrators, project leaders with appropriate site roles, and content owners have the option to subscribe other users to workbooks and views. For more information, see [Subscribe to Views](https://help.tableau.com/current/pro/desktop/en-us/subscribe_user.htm).

**Note:** To create and receive subscriptions, users need access to related databases and views. [See this list of requirements](https://help.tableau.com/current/server-linux/en-us/subscribe_alert_access.htm) for details.

Looking for Tableau Server on Windows? See [Setup a Server for Subscriptions](https://help.tableau.com/current/server/en-us/subscribe.htm "Opens topic in a new browser tab").

## Prerequisite: Configure the server to send subscription emails

Before you can enable subscriptions for a site, you need to complete the steps to enable subscriptions on the server. Follow the steps in these topics to configure subscriptions on the server.

1. [Configure SMTP Setup](https://help.tableau.com/current/server-linux/en-us/config_smtp.htm)
2. [Configure Server Event Notification](https://help.tableau.com/current/server-linux/en-us/email.htm)

## Enable subscriptions

After you have configured SMTP and server event notifications, you can enable subscriptions.

To enable subscriptions:

1. Sign into Tableau Server as a server administrator.
2. Go to the General tab of the Settings page for the site you want to configure for subscriptions:
    
    - If you have a single site, on the side navigation, click Settings and General.
    - If you have multiple sites, select the site you want to configure and click Settings and General.
3. Scroll to Subscriptions and select the subscription options for your users.
    
    **Note:** Subscription options are only visible after the TSM administrator has enabled the server-wide configuration option, Allow users to receive email for views that they have subscribed to. For details, see [Configure Server Event Notification](https://help.tableau.com/current/server-linux/en-us/email.htm).
    
    1. Select Let users subscribe to workbooks and views
    2. (Optional) To allow content owners to subscribe other users to their content, select Let content owners to subscribe other users.
    3. (Optional) To allow users to include attachments with their subscriptions, select Let users add attachments to subscribed workbooks and views. This option will not be available if the TSM administrator has not enabled attachments in TSM. For details, see [Configure Server Event Notification](https://help.tableau.com/current/server-linux/en-us/email.htm).
4. (Optional) Scroll to Email Settings.
    
    1. Enter an Email From Address that will show as the "From" address in email messages.
    2. Enter an Email Footer for email messages.
        
        A site's "From" address and message footer are also used in emails for [data-driven alerts](https://help.tableau.com/current/server-linux/en-us/data_alerts_admin.htm).
5. (Optional) Scroll to High-Visibility Data Labels in View and Workbook Subscriptions and select Include high-visibility quality warnings and high-visibility sensitivity labels in view and workbook subscription emails. (In earlier versions, scroll to Data Quality Warnings in Subscriptions and select Include data quality warnings in subscription emails.)
    
    **Note:** Data quality warnings in subscription emails are only visible when Tableau Catalog is enabled. For more information, see [Enable Tableau Catalog](https://help.tableau.com/current/server-linux/en-us/dm_catalog_enable.htm).
6. Click Save.

To specify the subscription schedules available to users, see [Create or Modify a Schedule](https://help.tableau.com/current/server-linux/en-us/schedule_manage_create.htm).

## Test subscriptions in a site

1. [Subscribe to a view](https://help.tableau.com/current/pro/desktop/en-us/subscribe_user.htm).
2. In the site with the subscription you want to test, on the side navigation, click Schedules.
3. Select the schedule you chose for the subscription, and then click Actions > Run Now.
    
    A snapshot of the view should be emailed to you within 10 minutes. If you experience an issue, see [Troubleshoot Subscriptions](https://help.tableau.com/current/server-linux/en-us/subscribe_trouble.htm).
    
    ![An email with a Tableau viz that user has subscribed to.](/tableau/current/en-us/server-linux/en-us/Img/subscribe_content_4.png)

## Manage all user subscriptions

1. In the side navigation, click Tasks, and then click Subscriptions.
    
    All user subscriptions for the current site appear, including information like subscriber name, view name, and delivery schedule.
2. Select any subscription you want to update. From the Actions menu, select Change Schedule, Change Subject, Change Empty View Mode, or Unsubscribe.
    
    (The empty-view option sends subscription emails only when data exists in a view. It's a good choice for high-priority alerts.)

## Suspended Subscriptions

By default, a subscription is suspended after 5 consecutive subscription failures and result in the subscription emails not sent. To change the threshold number of subscription failures that can occur before they are suspended, use the tsm configuration set option, backgrounder.subscription\_failure\_threshold\_for\_run\_prevention. This sets the threshold for the number of consecutive failed subscriptions necessary before suspending the subscription. This is a server-wide setting.

Only Server administrators can configure the threshold number of subscription failures before a subscription is suspended.

Server administrators can opt in to receive email notifications when a subscription is suspended. You can do this by navigating to **My account settings -> Subscription Notifications**. This setting is at a site-level so has to be configured for site separately.

### Resume suspended subscriptions

If a subscription fails more than five times, you'll receive a notification email that your subscription has been suspended. There are a few ways to resume a suspended subscription if you're a subscription owner or administrator:

- From the **My Content** area of Tableau web pages, an icon appears in the Last update column to indicate that the subscription is suspended. **Select ... > Resume Subscription** to resume.
- From the **Subscriptions** tab of the affected workbook, an icon appears in the last update column to indicate that the subscription is suspended. **Select ... > Resume Subscription** to resume.
- From the **Subscriptions** tab under **Tasks**, an icon appears in the last update column to indicate that the subscription is suspended. **Select ... > Resume Subscription** to resume (Server administrators only).

When a subscription is resumed, the alert failing count goes back to zero. The next evaluation of the subscription will occur at the next scheduled evaluation time.

## See also

[Subscribe to Views](https://help.tableau.com/current/pro/desktop/en-us/subscribe_user.htm) in the Tableau Desktop and web authoring Help.

[Project-level administration](https://help.tableau.com/current/server-linux/en-us/projects.htm#project-admin) to learn which site roles allow full Project Leader capabilities.