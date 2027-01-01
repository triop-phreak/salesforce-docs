---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a710759091c57e5178fbfe16d10f64ea6f2832a39db5c439adb1d91a627a8d95
title: Assign User Permissions for Enhanced Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_eilex_setup_user_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_setup_user_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f52209934262f225ca42cebde050fad716a3cf846dcf9fe10bd376e50c005722
description: To give users access to the Email Content object and to Salesforce Digital Experiences, assign permissions. A Salesforce admin is best equipped to assign the required permissions.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Assign User Permissions for Enhanced Email

To give users access to the Email Content object and to Salesforce Digital Experiences, assign permissions. A Salesforce admin is best equipped to assign the required permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>any Account Engagement Edition</span> with Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70053e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">To access Marketing Setup:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">
              <p>View Setup and Configuration </p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70053e69 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Marketing Setup, in the Quick Find box, enter Content, and then select **Content Setup**.
2. Click **Manage Assignments**.
3. On the Create Account Engagement Content permission set page, click **Manage Assignments**.
4. Click **Add Assignments**, and then select the users who need the permission set.
5. Click **Assign**.
6. For easy access to files, encourage users to add CMS Workspace and CMS Channel tabs to their navigation.
    1. Open the Account Engagement Lightning App.
    2. To edit tabs, click ![pencil icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/resources-global/_corporate/images/pencil.png) on the navigation.
    3. Click **Add More Items**.
    4. With **All** selected, search for CMS and select **CMS Workspaces** and **CMS Channels**.
    5. Click **Add 2 Nav Items** and save.

To allow a non-admin user to create workspaces and channels in the Digital Experiences app, assign the user the Create CMS Channels and Workspaces system permission.

#### See Also

- [Design, Test, and Send Emails](https://help.salesforce.com/s/articleView?id=mktg.pardot_eilex_create_emails_parent.htm&release=264.0.0&type=5 "Interactively design emails from scratch or from a template and send emails from the email content record. You can also preview and test your email before sending it.")