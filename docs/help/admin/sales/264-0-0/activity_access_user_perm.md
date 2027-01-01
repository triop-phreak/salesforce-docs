---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f246e9efe826bf0aa903d933587dec35f3d31463f8ba998eff5c1454c26f6548
title: Control Access to Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/activity_access_user_perm.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.activity_access_user_perm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f54abd2bd1e650a792c3c7e77ba094ec4e9a36a4a81c1c14f3348495ab7e0c02
description: Disable the Access Activities permission so users, such as guest users in Experience Builder sites, don’t have access to any tasks, events, and emails. That way, your reps and agents can be sure that their work remains private.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Control Access to Activities

Disable the Access Activities permission so users, such as guest users in Experience Builder sites, don’t have access to any tasks, events, and emails. That way, your reps and agents can be sure that their work remains private.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic, Lightning Experience, and all versions of the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions and in all editions that allow profile changes.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d93024e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93024e72 ">To disable activity access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93024e72 ">Customize Application and Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d93024e72 ">To access tasks, events, calendar, and email:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d93024e72 ">Access Activities</td>

          </tr>
        </tbody>
      </table>

This change also applies to Experience Builder sites and Salesforce Tabs + Visualforce sites, accessed through Lightning Experience, all versions of the Salesforce mobile app, and Salesforce Classic. Digital Experiences are available in Enterprise, Performance, Unlimited, and Developer editions.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Select or create a permission set, and then open **System Permissions**.
3. Based on your user license, update the permission set.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note Some licenses don’t allow permission set changes for this permission.
4. Verify that all the users you'd like to have access to activities have the Access Activities permission enabled on their profile.

When you disable the Access Activities permission, users also can’t see or create events on calendars.

Guest users have access to emails in these circumstances:

- Enhanced Email is enabled and the Access Activities permission is enabled on their profile
- Email-to-Case is enabled and the user has read access to cases
    
    The Access Activities permission doesn’t change user access to Email-to-Case emails. Emails associated with cases that a user has access to appear in the case feed and the case’s email related list.