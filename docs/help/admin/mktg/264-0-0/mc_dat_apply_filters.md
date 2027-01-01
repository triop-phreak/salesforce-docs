---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 13aa1b3c780a83a8be25059dfd2eb89c761897a9db9caddd7e1a083c1a3b4b4c
title: Apply Filters to Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dat_apply_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dat_apply_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 373e0500563d7590a2ac1945f439de534dab8e72e1b1cb6f5aa4845aa3206784
description: Filters enable you to focus on the data most relevant to you. When you select a filter in a dashboard, it applies to all dashboards.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Apply Filters to Dashboards

Filters enable you to focus on the data most relevant to you. When you select a filter in a dashboard, it applies to all dashboards.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Intelligence Reports and Intelligence Reports Advanced</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14633e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14633e54 ">To access dashboards</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14633e54 ">Access, View &amp; Export / Schedule / “Create &amp; Edit”</td>

          </tr>
        </tbody>
      </table>

To clear a filter, from the options menu at the top right, select **Clear User Filters Cache**.

To apply filters to the dashboard, select the filters, and click **Apply**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)

Note If you don’t see this option, make sure that you have the correct user permission.

These filters are available:

- **Send Date** – The date the email or message was sent. In some dashboards you can filter the send date by:
    - **Current** – The current date includes emails or messages sent within the selected timeframe, even if the emails or messages were opened after the selected timeframe. For example, if you set the time period to the month of October and sent an email on October 25 that wasn’t opened until November 2, the email is still included in the current time period.
    - **Compare to** – Identifies the timeframe you want to compare to. The comparison period shows whether the amount increased or decreased, by how much, and the percentage change.
- **Business Unit** – Filters dashboards by business unit. This filter is available only if you have permissions and are logged into the enterprise business account (the parent account).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_data_management_and_analytics-264-0-0-production-enus/7988f60d-cd94-4b42-8836-dc11773564b5/images/icon_note.png)
    
    Note You can filter the data by more than one selection.
- **Campaign** – Filters dashboards by campaign. This filter is available only if you assign a campaign to your emails in Marketing Cloud Engagement.
- **Email Name** – Filters dashboards by a specific email name.
- **Email Subject** – Filters dashboards by a specific email subject
- **Journey Name** – Filters dashboards by a specific journey name. (Only available if you have Journey Builder enabled in your account.)
- **Journey Version** – Filters dashboards by a specific journey version. (Only available if you have Journey Builder enabled in your account.)
- **Journey Activity Name** – Filters dashboards by a specific journey activity name. (Only available if you have Journey Builder enabled in your account.)
- **Mobile App** – Filters dashboards by a specific mobile app. This is the app name that the message was sent to.
- **Mobile OS** – Filters the dashboards by a specific mobile operating system, for example, Android or iOS.
- **Push Send Name** – Filters the dashboards by the name of the push message that was sent.
- **Push Send Title** – Filters the dashboards by the title used in the message content shown to the end user.