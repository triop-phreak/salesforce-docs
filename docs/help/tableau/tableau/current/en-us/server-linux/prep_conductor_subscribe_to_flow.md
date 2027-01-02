---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b113f8dba1f077a70ca4ec749258e735c23fc20f6eaae2b64b1ff692f8ac6cf
title: Notify Users of Successful Flow Runs
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/server-linux/prep_conductor_subscribe_to_flow.md
canonical_url: https://help.tableau.com/current/server-linux/en-us/prep_conductor_subscribe_to_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 890296fbc9d1298f62279d78dfdbf28dbe3c493ee933aa75b6d50421b55f5a58
description: Configure email notifications for successful flow runs and subscriptions.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Skip to main content](#main-content)

# Notify Users of Successful Flow Runs

_Supported in Tableau Prep Builder version 2021.4.1 and later and in Tableau Server and Tableau Cloud version 2021.4 and later. Data Management is required to use this feature._

Flow owners can subscribe themselves, individual users, and groups to email notifications for information about scheduled tasks for successful flow runs. The email includes links to data within the Tableau environment, and in Tableau Server, you can optionally include the details of the flow run in attached Excel and CSV files.

Flow subscriptions are added to scheduled tasks for flows. You can add flow subscriptions when you create a new flow task or to an existing flow task. Email notifications are sent when the scheduled task is completed successfully.

## Configure the site settings for flow subscriptions

By default, the Flow Subscriptions site setting for sending and receiving email notifications is enabled.

![The Flow Subscriptions site setting showing the check box for sending and receiving email notifications selected.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_site.png)

- The Let users send or receive emails that include flow output data option allows the flow owner to receive, and subscribe users and groups to successful flow run notifications. From the notification email, users can access the full data source or view the flow details from within Tableau.
- Tableau Server only (not recommended): The Attach .csv and .xlsx flow output files option lets the flow owner attach files to notification emails. The email recipients must be added to Tableau server, however, the files contain the data source and can be exposed outside of the Tableau system. This option is available only for on-premise environments.

## Publish the Flow

Publish the flow output as either a file, database table, or data source. Consider the following when saving the flow:

- (On-premise only) When publishing you can save the output as a file or as a database table and choose to attach either a .csv or .xlsx file type to the email.
- When publishing and saving the output as a published data source, the email notification provides a link to the flow in Tableau. Files cannot be attached to the email.
- When choosing to save as a file output, you must use a network share and the output and input location must be included in a safe list. For more information, see [Step 4: Safe list Input and Output locations](https://help.tableau.com/current/server/en-us/prep_conductor_configure_network_shares.htm).
- Flow subscriptions are supported on Windows and Linux. The following restrictions apply to flow subscriptions on Linux:
    
    - File outputs must be output to a Windows server.
    - For flows that output to a file, use the UNC format for the path: \\\\server\\path\\filename. Do not use a local drive letter.
    - The mounted path must be safe listed.
- When attaching files to an email, the file limit is approximately 25 MB for Tableau Cloud. When using an on-premise Tableau Server, you configure the size of attachment files.

## Add a flow subscription

1. As the owner of the flow, select a published flow in Tableau Server or Tableau Cloud that you want to add subscriptions to for email notifications.
2. You can add subscriptions to a new or existing task:
    - If you are adding a subscription to a new task:
        1. Click Scheduled Tasks > New Task.
        2. In the New Task dialog select a schedule to run the flow from the Select a schedule drop-down list.
        3. Enable Send email when done

- If you are adding a subscription to an existing task:
    1. Click Subscriptions > Subscribe.
    2. In the Add Flow Subscriptions dialog, select a schedule from the Frequency drop-down list.

4. In the Send to field, start typing the name of the user or group to populate the field. Select the users and groups that you want to send a notification to.
    
    Users and groups must be added to the Tableau environment by the administrator.
5. (Optional) To be included in the notification, check the Send to me box.
6. (Optional) In the Subject field, customize the default email subject line for the flow run notification.
7. (Optional) Add information about the flow run in the Email message text box.
8. Click Include output data and select the type of output that you want to include in the email.

- In Tableau Server, if you published your flow as a file or database table output you can choose to attach .csv or .xlsx files containing the data source to the email. This is not recommended because data can be exposed outside of the Tableau system.
![The check box to include the data source as an attachement when publishing flow output as a file or to a database table.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_text_out.png)- If you published your flow as a data source, you can choose to include the link to the data source. Attaching files to the email is not supported.
![The check box to include the link to the data source when publishing flow output as a data source.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_pub_data.png)

10. If you are adding a subscription to an existing task, click Subscribe.

## Unsubscribe from a flow subscription

To unsubscribe from notifications from the email, follow these steps.

1. Click Unsubscribe from the bottom of a subscription email.
2. As the flow owner, Sign in to Tableau Server or Tableau Cloud. At the top of the page, click the Notifications icon.
3. Expand the … menu, then select Remove notification.

To unsubscribe and remove the subscription as the flow owner, follow these steps.

1. Click Subscriptions.
2. Open the published flow in Tableau Server or Tableau Cloud.
3. From the list of flow subscriptions, click the selection box for the flow you want to unsubscribe from.
4. Select Actions \> Unsubscribe.

![The Subscriptions tab Action menu showing the Unsubscribe option.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_unsbscribe.png)

## View Subscriptions

You can view your current flow subscriptions in Tableau Server or Tableau Cloud.

- From the Subscriptions tab on the Overview page of the flow, you can see the list of current subscriptions.
- From the Subscriptions tab on the Tasks page, you can see the list of subscriptions along with subscriptions to workbooks.

## Resume suspended flow subscriptions

Sometimes, subscriptions fail because of an issue with the flow. If a subscription fails more than five times, you'll receive a notification email thatyour scheduled flow task has been suspended.

From the flow Overview page, you can see when a scheduled flow task fails.

![The flow Overview page that shows the details for a  flow run, including the output step, output name, status, schedule, and errors.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_overview.png)

There are a few ways to resume a suspended flow task. If you're flow owner:

- From the My Content area of Tableau web pages, an icon appears in the Last update column to indicate that the subscription is suspended. Select ... > Resume Scheduled Tasks to resume.
    
    ![The menu options to resume a suspended flow task with the option Resume Scheduled Tasks highlighted.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscription_resume.png)
- From the Scheduled Tasks page, an icon appears in the last update column to indicate that the subscription is suspended. Select the flow, then click Actions \> Resume.![The Scheduled Tasks tab Action menu showing the Resume option.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_resume_task.png)

## Access the flow data from a notification email

Depending on how the flow notification was configured, you can access the data source and file attachments from the notification email.

- Click View Flow to open the flow in Tableau Server or Tableau Cloud.
- Click the attachment file to view the flow data.

![An email notification that confirms the successful execution of a flow. The email provides details about the flow, its data source, and the sender.](/tableau/current/en-us/server-linux/en-us/Img/prep_conductor_subscribe_email.png)

### Who can do this

- Flow owners can create flow notification subscriptions for flows that they own.
- To receive notifications, users and groups must be added to the Tableau environment by the administrator.

For more information, review the following articles:

- Windows: [Set Users' Site Roles](https://help.tableau.com/current/server/en-us/users_site_roles.htm) and [Content Permissions and Ownership](https://help.tableau.com/current/server/en-us/permissions.htm)
- Linux: [Set Users’ Site Roles](https://help.tableau.com/current/server-linux/en-us/users_site_roles.htm) and [Content Permissions and Ownership](https://help.tableau.com/current/server-linux/en-us/permissions.htm)