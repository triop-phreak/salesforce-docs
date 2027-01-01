---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d08fa49ad5b333cc8e16e293ff21a22221d307e59943112ba57fd0ae24def86
title: Set Up Distributed Marketing and Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_distributed_marketing.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_distributed_marketing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3c7d782d73e96505f0e83add790a2e3f0500fcefaf74c3bed642c0ede490b3b
description: With Distributed Marketing and Alerts, marketers can help ensure quality content and consistent branding by sharing approved email templates with other users. To make Distributed Marketing and Alerts available, an admin must turn on the feature, assign permissions, and add the Distributed Marketing and Alerts components to campaign, lead, contact, and person account records.
products:
  - Marketing
release: "264"
---
# Set Up Distributed Marketing and Alerts

With Distributed Marketing and Alerts, marketers can help ensure quality content and consistent branding by sharing approved email templates with other users. To make Distributed Marketing and Alerts available, an admin must turn on the feature, assign permissions, and add the Distributed Marketing and Alerts components to campaign, lead, contact, and person account records.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d57335e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57335e49 ">To turn on Distributed Marketing and Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57335e49 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d57335e49 ">To assign content workspace and builder permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d57335e49 ">Content Admin role</td>

          </tr>
        </tbody>
      </table>

1. From Setup, use the Quick Find box to search for and select **Distributed Marketing & Alerts**.
2. Turn on the feature.
3. Assign permissions to marketers and other users. See [User Permissions for Distributed Marketing and Alerts](https://help.salesforce.com/s/articleView?id=mktg.mktg_dma_permissions.htm&release=264.0.0&type=5 "Assign the required permissions for creating email templates and sending Distributed Marketing and Alerts messages.").
4. Assign the permissions for viewing dashboards with engagement data.
    
    - To view the Unified Engagement History Dashboard, assign the **Tableau Next Included App Business User** and **View Unified Engagement History Dashboards** permission sets. See [Turn on Unified Engagement History Dashboards](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_unified_dashboards_enable.htm&language=en_US&type=5).
    - To view the Distributed Sends Performance dashboard, assign the **Tableau Next Included App Business User** and **Send Distributed Marketing Messages** permission sets. See [Monitoring Performance for Distributed Marketing Messages](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_dm_monitor_performance.htm&type=5&language=en_US).
5. [Install or update the Marketing Performance Intelligence app](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_marketing_performance.htm&type=5&language=en_US). This process can take several minutes to complete.
    
    If the install button is unavailable, Marketing Performance Intelligence is installed already.
6. Add the **Unified Engagement History Dashboard** component to the record pages. See [Create and Configure Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&type=5&language=en_US).
7. To add the **Distributed Sends Performance** tab to your users' Lightning app, go to App Manager and add it as a navigation item.
8. From Setup, go to Lightning App Builder and add components to record pages.
9. Add components to record pages.
    1. To open the Distributed Marketing and Alerts window from a lead, contact, or prospect record, insert the **Distributed Messages** component.
    2. To add a performance dashboard of aggregate email data to the campaign record, create a tab, and then insert the **Total Email Performance** component.
    3. To add the **Send Distributed Message** button to the Campaign Members related list on the campaign record, insert the button from the Related List section of the campaign page layout.
    4. To add the **Send Distributed Message** button to lead, contact, and prospect list views, insert the button on each page layout.
10. Verify that the components appear on records as expected.
11. Optionally, configure a [custom Lightning Web Component](https://developer.salesforce.com/docs/platform/lwc/guide/reference-lightning-distributed-marketing-open.html) that opens the Distributed Marketing and Alerts window from anywhere in Salesforce.

After you set up the feature, a marketer can create a template and configure a flow to make the template available to other users.

#### See Also

- [Distributed Marketing and Alerts](https://help.salesforce.com/s/articleView?id=mktg.mktg_dm_overview.htm&release=264.0.0&type=5 "To increase productivity and maintain brand consistency, marketers can share approved email templates with sales reps and other Salesforce users. Distributed Marketing and Alerts makes it easier for non-marketing users to send email content that’s on brand and approved by marketing.")