---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa8e0bc32f6e01b8012c096bca6306e06c40084f55a9e079b799016ce5b3b47a
title: Enable Case Feed Actions and Feed Items in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/case_interaction_enabling.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.case_interaction_enabling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a14184b3ab978b7f80f5ef39376ba877df3b22ef379ad2eadbc7a3e19b91270
description: Enabling Case Feed actions and feed items gives your users access to some standard actions they need when working with cases, such as Email and Change Status, and to feed items related to those actions.
products:
  - Service Cloud
release: "264"
---
# Enable Case Feed Actions and Feed Items in Salesforce Classic

Enabling Case Feed actions and feed items gives your users access to some standard actions they need when working with cases, such as Email and Change Status, and to feed items related to those actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49420e64">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49420e64 ">To change support settings:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49420e64 ">
                <p>Manage
                  Cases</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize
                  Application</p>
              </td>

            </tr>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49420e64 ">To create and edit profiles and permission sets:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49420e64 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note In Salesforce orgs created before the Winter ’14 release, you must enable feed tracking on Cases before you can enable the Case Feed actions and feed items. If feed tracking isn’t enabled, then the Enable Case Feed Actions and Feed Items isn’t visible.

In Salesforce organizations created after the Winter ’14 release, feed tracking on cases and Case Feed actions and feed items are automatically enabled.

1. From Setup, enter Support Settings in the Quick Find box, then select **Support Settings**.
2. Click **Edit**.
3. Select Enable Case Feed Actions and Feed Items.
4. Click **Save**.

When you enable Case Feed actions and feed items, your cases are upgraded to the new user interface automatically. We recommend that you wait until this upgrade process is finished before giving users access to Case Feed.

## Create Permission Sets for Case Feed

After you enable Case Feed for your organization, create a permission set to give users access to it.

1. Create a permission set for Case Feed.
2. On the Permission Set page, click **App Permissions**.
3. Select Use Case Feed. Optionally, select any other permissions you want to include in the set.
4. Click **Save**.

The Use Case Feed permission is available only on orgs created before Winter ‘14 that haven’t enabled feed-based layouts. Case Feed is automatically enabled and assigned to all standard profiles in Salesforce organizations created after the Winter ’14 release.

If you have an existing permission set, you can edit it to include the Use Case Feed permission. However, doing so affects field visibility on the Printable View page. When the permission is enabled, you can't see all the record fields. To view all record fields, disable the permission.

## Assign Case Feed to Users

After you've enabled Case Feed in your organization and created a permission set that includes it, assign that permission set to users.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Select a user's name.
3. In the Permission Set Assignments list, click **Edit Assignments**.
4. Select the permission set you want in the Available Permission Sets list, and then click **Add**.
5. Click **Save**.

## Give Users Access to Case Feed Through Custom Profiles

Instead of giving users access to Case Feed through permission sets, you can create a custom profile that includes the Use Case Feed user permission.

1. Create a profile.
2. On the Profile page, click **Edit**.
3. In General User Permissions, select Use Case Feed.
4. Click **Save**.
5. Assign users to the profile.

#### See Also

- [Set Up Cases for Salesforce Classic](https://help.salesforce.com/s/articleView?id=service.case_interaction_setting_up.htm&release=264.0.0&type=5 "Follow these high-level steps to set up Case Feed in Salesforce Classic.")