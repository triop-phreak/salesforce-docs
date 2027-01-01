---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e1b876c7d3d1951b108f6ea439cc4a962d421d52841361abe50d2b5641731c0
title: Get Scheduled Updates with Email Subscriptions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_subscriptions.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03834185b55d5bf4696118875c583061adec1ced882f86306c9f75cbbe34d007
description: Subscribe to lenses and dashboard widgets and receive a daily or weekly email with updates on your most important charts and metrics, and table data in .csv attachments.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Scheduled Updates with Email Subscriptions

Subscribe to lenses and dashboard widgets and receive a daily or weekly email with updates on your most important charts and metrics, and table data in `.csv` attachments.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with CRM Analytics in Enterprise, Performance, and Unlimited Editions for an extra cost. Also available in <a href="https://help.salesforce.com/articleView?id=bi_tutorials.htm&amp;language=en_US" target="_blank">Developer Edition</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d180433e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180433e66 ">To set subscriptions on CRM Analytics lenses and dashboard widgets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180433e66 ">Subscribe to CRM Analytics Assets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d180433e66 ">To subscribe to tables and receive email with table data in attached .csv
              files:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d180433e66 ">Download CRM Analytics Data</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note To subscribe to a lens or dashboard widget based on Data 360 objects, turn on **Opt into Hyperforce Headless Browser Service** under Analytics settings.

To set up an email subscription, follow these steps.

1. Locate a dashboard widget or a lens with information you want delivered to you with regular email updates.
    - For a widget, you can use the dashboard’s filters and selectors to create a more personalized view of your data.
    - For a lens, be sure to save before subscribing.
2. Select **Subscribe** from the menu on a dashboard widget, or from a lens, click the **Show Subscriptions** icon (![Subscribe action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscriptions_icon.png)).
3. The first time you subscribe, you’re asked to set the schedule for your subscription email. Select the frequency and timing, and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Subscription emails are sent based on your time zone. You don’t need to convert the hours manually.
4. Enter a title for the subscription, and click **Subscribe**. The subscription appears in the Subscriptions panel.
    
    That’s it! All subscriptions arrive together in one email.

Here’s more you can do with subscriptions.

- When viewing a dashboard, click the envelope (![Subscribe action icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscriptions_icon.png)) to open the Subscriptions panel and show numbers in blue (![Notification number](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_dashboard_annotation_attached.png)) on widgets that have subscriptions.
- To view the filters on a widget subscription, click the subscription tile in the dashboard Subscriptions panel.
    
    ![Subscriptions panel open with a subscription's filters](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscription_filters.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Filters in SAQL queries aren’t listed in the Subscriptions panel but are referenced as “custom.”
- To see a preview of your subscription, click Subscriptions on the CRM Analytics home page and select **Widget Subscriptions**. In the Subscription Preview, click the title of a subscription to go to its dashboard or lens.
- In the Subscription Preview, you can arrange the order of your subscriptions. Newly subscribed widgets and lenses are added last by default. To reorder subscriptions, use the arrow buttons and actions in the menu next to the title. You see the new order in the Subscription Preview immediately and in your subscription email when it next arrives in your inbox.
    
    ![Subscription reorder controls including arrow buttons and menu actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscriptions_reorder.png)
- To take action from the Subscription Preview, open the menu on the chart or table.
    
    ![Subscription Preview with widget dropdown open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscriptions_preview_dropdown.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note When you subscribe to a table, the Subscription Preview shows the first rows of the table and you can scroll to see succeeding rows. The subscription email body contains a placeholder for the table and a `.csv` file of the table data is attached.
- To change the frequency or timing of subscription emails, click **Edit** on the Subscription Preview.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note To receive emails, **Enabled** must be selected.
    
    ![Schedule Subscriptions dialog](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscriptions_schedule.png)
- To delete a subscription, select Delete from the menu on the subscription in the Subscriptions panel of the dashboard or lens. To remove an item from the Widget Subscriptions in the Subscription Preview, select **Delete** from the menu next to the title of the widget or lens. You can also delete all Widget Subscriptions from the menu at the top of the Subscription Preview.
    
    ![Subscription Preview menu open showing Delete](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_subscription_delete.png)

Take note of these considerations for CRM Analytics subscriptions.

- Set up subscriptions in the CRM Analytics Studio, the Analytics tab, and in embedded CRM Analytics dashboards.
- You can schedule one Widget Subscriptions email with up to 20 subscriptions. You can also subscribe to 4 collections. For more information about collections, see [Subscribe to Multiple Shared Collections](https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_collections.htm&release=264.0.0&type=5 "Subscribe to collections of lenses and receive a daily or weekly email with updates on your most important charts and metrics, and table data in .csv attachments. Subscribe to as many as four collections that you created or that were shared with you. Each collection subscription has its own schedule for when you receive CRM Analytics email."). The maximum number of subscriptions per hour per org is 100.
- To limit email size, charts are rendered within defined width and height.
- Table data `.csv` attachments can be up to 3 MB each, with total attachments per email up to 15 MB.
- Subscriptions are available on all widgets and lenses except maps.
- You can subscribe to any lens that is saved in SAQL format in CRM Analytics. If you must convert a lens to SAQL, we let you know when you try to subscribe. To convert to SAQL, open Query Mode, click **Run Query**, and then save the lens.
- A lens subscription is dynamic, which means that any change saved to a subscribed lens is automatically reflected in the subscription email and preview. Because a lens subscription is dynamically in sync with its lens, you can’t delete a lens while there’s a subscription to it.
- A widget subscription is based on a snapshot of the query at the time you subscribed, and the subscription isn’t automatically updated when the dashboard is edited. After a subscription is set, any change to the dashboard or update to the query or widget properties doesn’t change the subscription. Conditional formatting, measure formats, and column names in compare tables are captured when a subscription is created and aren’t automatically updated.
- If a widget’s query includes results from another query, the outside query is run only at the time that the subscription is created. Queries with dependencies can cause subscription emails to become inaccurate over time. Before subscribing, consider revising a widget’s query to remove its dependencies.
- You can subscribe to the same widget multiple times to get updates with different filtered views. Each subscription captures the state of the widget with any dashboard filters or selections you’ve applied.
- Subscriptions to widgets based on SOQL, Apex, Salesforce Direct, and CRM Analytics Direct queries, such as direct queries on Salesforce objects, Snowflake, and Google BigQuery, aren’t supported.
- Subscriptions aren't supported in dashboards that were created in orgs enabled with CRM Analytics Time Zones.
- Custom tooltips on number widgets aren’t included in subscription preview or email.
- If a subscription is based on a SAQL query or a compare table, and filters have been applied, the filters aren’t listed in the Subscriptions panel.
- Subscription emails are typically sent from the email address of the user who created the CRMA notification. To use an organization-wide email address, in Setup, select **Use Org-Wide Email Address for Subscriptions and Notifications**, and then select the organization-wide email address to use from the dropdown list. The dropdown displays only the email addresses with purpose set as Default No-Reply Address in the Organization-Wide Addresses page in Setup. Org-wide email addresses with purpose set as User Selection are displayed only when the System Administrator role is selected.
- You can also subscribe to lenses and dashboard widgets based on Data 360 objects, including data lake objects (DLOs), data model objects (DMOs), and calculated insights (CIs). These subscriptions use the same schedule, delivery, and email format as subscriptions for standard datasets.
- Make sure that the sender email address on your user record is verified or empty. If sender email contains an unverified email address, subscription emails aren't sent. To fix this issue, verify the address or clear it from your user record. When sender email is empty, subscription emails are sent from your primary verified email address.

#### See Also

- [Enable Downloading Data from CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_download_enable.htm&release=264.0.0&type=5 "Enable users to download the results from lens explorations and dashboard widgets as Microsoft® Excel® (.xls) or comma-separated values (.csv) files. Enable users to subscribe to tables and receive email with the table data in attached .csv files.")
- [Secure Image Sharing and Downloading](https://help.salesforce.com/s/articleView?id=analytics.bi_setup_secure_images_enable.htm&release=264.0.0&type=5 "Control who shares dashboard and lens images to prevent users or profiles from sharing sensitive images. By default, all users can share images of lenses, dashboard widgets, and whole dashboards that contain your org’s data.")
- [Subscribe to Multiple Shared Collections](https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_collections.htm&release=264.0.0&type=5 "Subscribe to collections of lenses and receive a daily or weekly email with updates on your most important charts and metrics, and table data in .csv attachments. Subscribe to as many as four collections that you created or that were shared with you. Each collection subscription has its own schedule for when you receive CRM Analytics email.")