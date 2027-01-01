---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f090f720e8d0993306386982090bec67fc49cb5eefd25854ee186fa323f95fb5
title: Subscribe to CRM Analytics Dashboard Widgets in Experience Cloud Sites (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_subscriptions_for_community_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_for_community_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ff91d721ad2acd740257a8fe1a4ec91dfc8520fc54af236b8de4a42aa5bc729d
description: Subscribe to dashboard widgets embedded in your Experience Cloud site to receive regular updates via email. Each subscription captures the state of the asset with any filters or selections that you applied, ensuring that you see the metrics most relevant to you.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Subscribe to CRM Analytics Dashboard Widgets in Experience Cloud Sites (Beta)

Subscribe to dashboard widgets embedded in your Experience Cloud site to receive regular updates via email. Each subscription captures the state of the asset with any filters or selections that you applied, ensuring that you see the metrics most relevant to you.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Dashboard Widget Subscriptions in Experience Cloud Sites is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d89545e85">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89545e85 ">To subscribe to CRM Analytics dashboard widgets in Experience Cloud sites</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89545e85 ">Use Subscription Emails</td>

          </tr>
        </tbody>
      </table>

Depending on the type of portal user, assign one of these permission sets.

- For partner users, assign the Analytics Cloud - Wave Community Users permission set.
- For customers, assign the CRM Analytics For Community Logins or CRM Analytics For Community Members permission set.

Standard permission sets for community users don't include the Use Subscription Emails permission. To download, share, view, and subscribe to CRM Analytics dashboard widgets in Experience Cloud sites, admins must create a custom permission set along with the required system permissions.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note Contact your account executive if you can't access the Use Subscription Emails permission.

1. From Setup, in the Quick Find box, enter Analytics, and then click **Settings**. Select **Enable Subscriptions for Experience Cloud Users (Beta)**.
2. Log in to your Experience Cloud site, and in the dashboard settings, select **Enable Subscriptions**.
3. Open a CRM Analytics dashboard.
    
    To create a personalized view before subscribing to a widget, apply any dashboard filters or selectors.
4. From the dashboard widget actions, click **Subscribe**.
5. Select a frequency of **Daily**, **Weekly**, or **Monthly**, and choose the time of day.
    
    Subscription emails are sent based on your local time zone.
6. To receive a snapshot and data summary to your mail, select **Email**.
7. Enter a title for the subscription and click **Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)
    
    Note Community users can subscribe to widgets only if you share the dashboards with the community. To share a dashboard, place the dashboard and related assets in an app and share the app with community members.

- **[Edit or Delete CRM Analytics Widget Subscriptions in Experience Cloud Sites (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_edit_or_delete_subscriptions_for_community_users.htm&release=264.0.0&type=5)**  
    You can update the schedule and filters for your subscriptions or permanently delete them when they are no longer needed. Updates to subscriptions ensure you continue to receive the most relevant data insights in your Experience Cloud site.
- **[Considerations and Limitations for Dashboard Widget Subscriptions in Experience Cloud Sites (Beta)](https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions_for_community_users_considerations_limitations.htm&release=264.0.0&type=5)**  
    Keep these considerations and limitations in mind when subscribing to CRM Analytics dashboard widgets in Experience Cloud sites.