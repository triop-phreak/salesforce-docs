---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42bfa070f9ea3e7ac5c93d7ae7d14583e993d6b88fae78c2146e85007b125309
title: Assign Einstein Activity Capture to Sales Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/aac_setup_assign_standard.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.aac_setup_assign_standard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f4ef1b9ff5f4ac968039c3e44b25a9ec00a14a4261a51b67915d716a3ad12f6
description: An Einstein Activity Capture permission set includes all the required permissions for access. Assign a permission set to users then, during setup, add users with permission to an Einstein Activity Capture configuration.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Assign Einstein Activity Capture to Sales Users

An Einstein Activity Capture permission set includes all the required permissions for access. Assign a permission set to users then, during setup, add users with permission to an Einstein Activity Capture configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note We’re reorganizing the Einstein Activity Capture documentation. We’re moving some information around, but we aren’t deleting anything.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167512e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167512e75 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167512e75 ">Assign Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167512e75 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167512e75 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

Sales Engagement (Premium) licenses provide access to Einstein Activity Capture permission sets. The Sales Engagement Basic User permission set doesn’t provide access to Einstein Activity Capture.

There are two permission sets for Einstein Activity Capture. Einstein Activity Capture Standard is available for 100 users. To grant access to more users, use the Standard Einstein Activity Capture (Additional User) permission set.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important The Standard Einstein Activity Capture permission set is for users who don’t have a Sales Cloud Einstein, Inbox, or Sales Engagement license. Einstein Activity Capture Standard isn’t available for Salesforce Government Cloud customers.

1. From Setup, enter Permission Sets in the Quick Find. Then, select **Permission Sets**.
2. Click the Standard Einstein Activity Capture permission set.
3. Click **Manage Assignments** and assign the permission set to users.

Assigning the permission set is only part of giving users access. To connect their email and calendar accounts, users who don’t use Inbox must also be added to an active Einstein Activity Capture configuration. To add users to a configuration, see [Define Which Data to Capture Through an Einstein Activity Capture Configuration](https://help.salesforce.com/s/articleView?id=sales.aac_setup_create_configuration.htm&release=264.0.0&type=5 "Configurations determine which data gets captured and how it flows between Salesforce and your connected account. You create one configuration during the initial setup and you can add more to customize data capture and sync behavior for specific users or profiles. By default, Einstein Activity Capture syncs events and contacts bi-directionally, though you can edit these settings at any time.")

#### See Also

- [Assign a Permission Set License to a User](https://help.salesforce.com/s/articleView?id=platform.users_permissionset_licenses_assign.htm&type=5&language=en_US)
- [Set Up Einstein Activity Capture for Your Team](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&release=264.0.0&type=5 "Get your sales reps up and running with Einstein Activity Capture. Give users access to Einstein Activity Capture. Connect your company’s email and calendar application to Salesforce, and create a configuration that controls how data moves between applications. Define settings such as which data to exclude and how activities are shared. When you’re done configuring Einstein Activity Capture, your users have some setup to do, too.")
- [Differences Between Einstein Activity Capture Editions](https://help.salesforce.com/s/articleView?id=sales.aac_standard_differences.htm&release=264.0.0&type=5 "Einstein Activity Capture Standard is available for users who don’t have Performance or Unlimited editions or a Sales Cloud Einstein, Inbox, Sales Engagement, or Revenue Intelligence license. Einstein Activity Capture has a few differences depending on which version you use.")