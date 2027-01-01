---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 19725531d0c673df95def0dea587302b2c3c873eb9f887731325c8c10515d368
title: "Quick Start: Set Up SMS Prerequisites"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_sms_quick_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_sms_quick_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 493c01f9579c1c8a3250becf8b5f1c80fb4e5922e552311d97c7470658c5b701
description: This Quick Start guide covers the preliminary steps that are required to send SMS messages with Marketing Cloud Next using United States and Canada 10-digit long codes (10DLC). It outlines the simplest implementation, so that your team can get up and running. For in-depth information, special features, or customization options, we provide additional resources along the way.
products:
  - Marketing
release: "264"
---
# Quick Start: Set Up SMS Prerequisites

This Quick Start guide covers the preliminary steps that are required to send SMS messages with Marketing Cloud Next using United States and Canada 10-digit long codes (10DLC). It outlines the simplest implementation, so that your team can get up and running. For in-depth information, special features, or customization options, we provide additional resources along the way.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> or <strong class="uicontrol">Advanced</strong> Edition</span> and Salesforce Message Credits - SMS add-on</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d40164e75">User permissions needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40164e75 ">To manage settings in Salesforce Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40164e75 ">
              <p>System Administrator profile </p>
              <p>AND </p>
              <p style="margin-bottom:0;">Marketing Cloud Admin permission
                set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User permissions needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40164e75 ">To manage settings in <span>Data 360</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40164e75 "><span>Data Cloud Architect</span> permission set</td>

          </tr>
        </tbody>
      </table>

![A graphic with an overview of the sections in this quick start guide](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_sms_quick_start.png)

Included in this guide:

- Identify Admins and Assign Permissions
- Enable Marketing Cloud Next
- Install Data Kits
- Map an E164 Phone Number
- Configure Identity Resolution
- Set Up Reporting

## Identify Admins and Assign Permissions

When you configure Marketing Cloud Next, you work in Salesforce Setup, Data 360, and Data Cloud Architect Setup. Before you can begin, make sure you or other admins on your team have the necessary roles and permissions.

1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. Under Available Permission Sets, select the permission sets you want to add, and then click **Add**.
    - Marketing Cloud Admin—Users who have this permission set can configure most settings in Salesforce Setup. They can also publish and activate campaigns and segments.
    - Data Cloud Architect—Users who have this permission set can configure settings in Data 360 setup and on other data modeling objects.
5. To remove a permission set assignment, select it under Enabled Permission Sets, and then click **Remove**.
6. Save your changes.

To learn more about user access in Marketing Cloud Next, including how to add workspace and site contributors, check out [User Permissions in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_permissions_ref.htm&release=264.0.0&type=5 "Marketing Cloud Next comes with two permission sets: Marketing Cloud Admin and Marketing Cloud Manager. Many individual permissions are available for managing access more granularly throughout the app. The permissions list can help you build a custom permission set or troubleshoot access issues.") and [Manage User Access](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_user_access.htm&release=264.0.0&type=5 "Add users and assign roles and permissions to make sure your team can access the necessary tools to complete their work in Marketing Cloud Next.").

## Enable Marketing Cloud Next

Next, go to **Setup** | **Marketing Cloud** | **Basic Settings**. In the Enable Marketing Cloud section, confirm that each task is complete. Then, click **Enable** to start the automated process of connecting the necessary content and privacy tools.

![Image shows Enable Marketing Cloud section with an Enable button.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_quickstart_enable_cloud.png)

To troubleshoot or learn more about the prerequisites, check out [Getting Started with Marketing Cloud Next Setup](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_setup_overview.htm&release=264.0.0&type=5 "To get started with Marketing Cloud Next, complete some basic settings, then continue through the required and recommended steps. The time it takes to complete setup depends on the features that you want to use.").

## Deploy Data Kits

On the Basic Settings page, click **Deploy** to get data kits that are required to work with marketing data. This process automatically deploys the related data streams in Data 360.

This process may take a few minutes. Refresh the page to confirm everything deployed successfully. To learn more about the data kit deployment process, see [Deploy Data Streams](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_kits_install_main.htm&release=264.0.0&type=5 "Data kits contain the objects, fields, and data connections that make Marketing Cloud Next work. Marketing data kits are required for all Marketing Cloud Next users, but the sales data kit is optional based on how you manage your CRM data.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note When one or more of the required marketing data kits needs an update, we’ll let you know so you can return to the setup assistant and get the latest versions.

## Map an E164 Phone Number

To include Normalized Phone in an Identity Resolution ruleset, you must manually map an E164 formatted phone number to the contact point phone.

1. In the Data 360 Data Streams tab, select the **Contact** data stream.
2. Under Data Mapping, click **Review**.
3. Map the Business Phone field on the Contact DLO to the Formatted E164 Phone Number field on the Contact Point Phone DMO.
4. Save your work and repeat these steps on the Lead object.

## Configure Identity Resolution

You’re almost done setting up your marketing data environment. The next step is to tell Salesforce how you want to unify your customer data by creating an identity resolution ruleset. You can quickly generate a default ruleset that uses Normalized Phone as a match rule, or configure a custom ruleset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note Identity resolution rulesets consume Data 360 credits, which impacts billing. We recommend having only one active ruleset for the Individual object, and one ruleset for the Account object. Maintaining two rulesets per object increases the amount that you’re billed for identity resolution. See [Data 360 Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&language=en_US).

1. On the Basic Settings page, scroll to the Identity Resolution Rulesets section.
2. In the Unified Individual section, click **Generate Ruleset**.
3. Review the confirmation details and click **Generate**.
4. Confirm that your new ruleset is published.
    1. In Data 360, go to **Identity Resolutions**.
    2. Next to the Identity Resolution ruleset that you generated, confirm that the ruleset status is published.

To learn more, including steps for how to create a custom ruleset for both the Individual and Account objects, see [Configure Identity Resolution Rulesets](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_data_identity_resolution.htm&release=264.0.0&type=5 "Identity resolution is a critical step to organizing and unifying your data. Usually, when your data originates from many systems, it’s modeled and labeled differently in each place. Identity resolution rulesets define the relationships among data model objects (DMOs) and their fields. After you configure these rules, Data 360 can organize related and duplicate data into unified individual records that marketers can use to target audiences.").

## Set Up Reporting

After you finish setting up your channel, your last task is to configure your reporting tools. First, install Marketing Performance Intelligence to get insights and dashboards powered by Tableau. Then, install the marketing analytics packages that include additional preconfigured dashboards and folders with reporting data about your marketing efforts. Finally, make sure users can access analytics folders.

1. Install Marketing Performance Intelligence.
    
    Using the Marketing Performance Intelligence feature consumes Data 360 credits, which can increase your bill. Learn more about the billing impact of Data 360\-powered features.
    
    1. From Setup, in the Quick Find box, enter Marketing and click **Marketing Performance Intelligence**.
    2. In the Install Marketing Performance Intelligence section, click **Install**.
    3. Assign the Tableau Next Included App Business User permission set to any users who require access to Marketing Performance Intelligence data.
    4. In the Marketing app, go to the Marketing Performance Intelligence tab to view the main dashboard and confirm that your install is complete.
2. Install the additional analytics packages.
    1. From Setup, in the Quick Find box, enter Reporting. Under Marketing Setup, click **Reporting and Optimization**.
    2. From the Analytics Packages section, install the Marketing Engagement Analytics package and Flow Reports Analytics Package for all users. To learn more about these packages, see [Set Up Analytics Reports and Dashboards](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_reports.htm&release=264.0.0&type=5 "Marketing analytics packages include preconfigured dashboards and folders with reporting data about your marketing efforts.").
3. From the Marketing app, make folders available to users.
    1. On the Analytics tab, click **Browse** (1), and select **Folders** (2). For each report or dashboard folder, click and select **Share**.
        
        ![Analytics page showing Browse and Folders buttons.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_analytics_folders_browse.png)
    2. For each report or dashboard folder, click ![the Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/actions_button.png), and then select **Share**.
    3. For Entire Organization, set the access to **Viewer**.
    4. To add other users or groups, such as editors or managers, search for them in the Name field, and then apply the correct role.
    5. Save your changes.

To learn more about reporting and dashboards, see [Measure Success](https://help.salesforce.com/s/articleView?id=mktg.mktg_reporting.htm&release=264.0.0&type=5 "Monitoring performance and reporting on your successes are a significant part of a marketer’s job. Marketing Cloud Next includes reporting options powered by Data 360 and Tableau Next.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note To avoid data processing issues, preserve field visibility for the Data 360 Salesforce Connector permission set. Visibility can change when you delete a field, change the permissions on a field, or change the API name for a custom field.

Now that you’ve set up your SMS prerequisites, it’s time to request your brand, campaign, and 10-digit long code (10DLC).