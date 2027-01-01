---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8035122b41098c61b9affb859ef818fa4d13d99dfced851826321c3adc99db9c
title: Set and Send Smart Notifications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_notifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_notifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9be0ae62734961fad139c8f0f5ca19074f71f1c99f78bb8263a8753bd3a527c
description: Set up CRM Analytics to notify you about changes to your important business metrics, when and where you choose. Attach notification criteria to widgets in dashboards, and select when to run the queries. You can see notifications in CRM Analytics, Lightning Experience, CRM Analytics for iOS, and email. Add recipients from your org to the email’s distribution list to notify colleagues at the same time as yourself.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set and Send Smart Notifications

Set up CRM Analytics to notify you about changes to your important business metrics, when and where you choose. Attach notification criteria to widgets in dashboards, and select when to run the queries. You can see notifications in CRM Analytics, Lightning Experience, CRM Analytics for iOS, and email. Add recipients from your org to the email’s distribution list to notify colleagues at the same time as yourself.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics, which is available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in <strong>Developer</strong> Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58754e73">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58754e73 ">To set notifications on CRM Analytics dashboard widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58754e73 ">
              <p>Use CRM Analytics</p>
              <p style="margin-bottom:0;">Run Reports</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58754e73 ">To email additional recipients:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58754e73 ">Add Recipients to CRM Analytics Notifications</td>

          </tr>
        </tbody>
      </table>

To set up a CRM Analytics notification, follow these steps.

1. Locate a dashboard widget that shows information you want to be notified about. You can set notifications on any chart except timeline or values table. If needed, you can use the dashboard’s selectors to create a more personalized query of your data.
2. Select **Set Notification** from the widget’s dropdown list.
    
    ![Dropdown menu on dashboard widget](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_notification_widget_menu.png)
3. In the Notifications panel, enter a name for your notification, if needed.
    
    ![New Notification Panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_notifications_new.png)
4. Set the value that you want to know about as soon as your widget query returns it. Depending on the chart, the panel provides relevant options to select for creating a notification. You can include up to four groupings. If the chart has multiple measures, select the one you want from the list of options.
    
    For example, if you wanted to know when your team has reached 75% of quota, you’d click **Set Notification** on the Quota Attainment number widget. In the Notifications panel, you’d select **Equals or is greater than** from the dropdown list and enter 75 for the threshold value.
    
    Notifications read roughly like a sentence. For example, “Notify me when any channel’s sum of open cases is less than 20.” Or, “Notify me when any product or reason count of cases is greater than 30.”
5. Select the frequency and time when you want the query to run.
6. If the dashboard is in a shared app, then you can add people to your email distribution list. Click **Edit Recipients** to add users who have access to the dashboard.
7. Test your notification on the spot with **Save and Run**, or simply click **Save**.

A tracking tile appears in the Notifications section of your CRM Analytics home page.

![CRM Analytics home page with Notifications selected and three notification tiles](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_notifications_tracking_tiles.png)

When the conditions you’ve set for the notification are met, you get the message on the tile. You’re also notified via email, and in CRM Analytics and Lightning Experience, the bell icon (![Bell Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_notification_bell.png)) alerts you with a number in red.

In CRM Analytics, the dropdown list from the bell includes the option to open the Manage CRM Analytics Notifications dialog box. You can also manage notifications on the dashboard. The bell icon with the plus (![Bell Plus Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_notification_bell_plus.png)) opens the All Notifications panel and shows numbers in blue (![Notification number](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_annotation_attached.png)) on widgets that have notifications. In the All Notifications panel, each notification has a dropdown action list for editing and deleting the notification.

![Side panel showing All Notifications](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_notifications_all.png)

Clicking the link in a notification email, the notification manager, or a notification tile on your CRM Analytics home page, takes you to the dashboard view relevant for the notification. You immediately see the dashboard page with your filters and selections, and with the notification set up in the side panel. If you want to make any changes, click the **Edit** button. In edit mode, you can also activate or deactivate the notification, and select whether to show the tracking tile on the CRM Analytics home page.

Take note of these considerations for CRM Analytics notifications.

- Each user can set up to 10 notifications.
- Notifications are available on all widgets except timeline charts and values tables.
- A notification is based on a snapshot of the query behind the widget. If the dashboard is later edited, the notification isn’t automatically updated. The notification continues to use the query as it was at the time when the notification was set.
- For queries with groupings, all results are evaluated for the notification criteria, not just the first row.
- Notifications for widgets with queries based on results bindings aren’t supported, including dynamic widget titles.
- Notifications for widgets based on SOQL, Apex, Salesforce Direct, and CRM Analytics Direct queries, such as direct queries on Salesforce objects, CDP, Snowflake, and Google BigQuery, aren’t supported.
- Notifications aren't supported in dashboards that were created in orgs enabled with CRM Analytics Time Zones.
- If a notification is created in the Analytics Studio, the link in the notification email opens the dashboard in Analytics Studio. If a notification is created on an embedded dashboard or in Analytics Tab, the link in notification email navigates the user to the Analytics Tab.
- Notification tracking is available in the CRM Analytics app for iOS, but it isn’t available in the CRM Analytics app for Android or in the Salesforce mobile app.
- Notification tracking tiles use flat gauge or bar chart visualizations to show progress toward the conditions set in the notifications. The tiles are separate from the dashboard and don’t use the dashboard’s chart types and widget properties.
- Adding recipients doesn’t create personal notifications for them. The added recipients don’t get in-app notification via the bell icon, and they don’t see the notification on their home page. Recipients get the notification email sent from the email address of the user who set up the notification.
- Once added to the notification email distribution list, recipients can’t remove themselves and must ask the email sender to be removed.
- If a notification is on a widget that's based on a SAQL query or a compare table, and filters have been applied, the filters aren’t listed in the Notifications panel.
- Notification emails are typically sent from the email address of the user who created the CRMA notification. To use an organization-wide email address, in Setup, select **Use Org-Wide Email Address for Subscriptions and Notifications**, and then select the organization-wide email address to use from the dropdown list. The dropdown displays only the email addresses with purpose set as Default No-Reply Address in the Organization-Wide Addresses page in Setup. Org-wide email addresses with purpose set as User Selection are displayed only when the System Administrator role is selected.