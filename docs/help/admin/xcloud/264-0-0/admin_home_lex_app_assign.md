---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e962bb5c35b5a0891ab748f3faaf5412f2d7188a8c7dde64aeb300da857ddea1
title: Assign Custom Home Pages to Specific Apps and Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_home_lex_app_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_home_lex_app_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1391e4ba4e66fe5d4b4d67ea9e92eb83acd2db229f5aa887c8aa4f7fab582901
description: Assign home pages to different apps and app-and-profile combinations to give your users access to a Home page perfect for their role.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Assign Custom Home Pages to Specific Apps and Profiles

Assign home pages to different apps and app-and-profile combinations to give your users access to a Home page perfect for their role.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129465e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129465e82 ">To create and save Lightning Pages in the Lightning App Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129465e82 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129465e82 ">To view Lightning Pages in the Lightning App Builder</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129465e82 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

You can set page assignments by app in three different ways. You can use the Lightning App Builder to assign profiles to a single Home page, but Setup offers more control over page assignments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This applies only to Lightning apps. Classic apps can be viewed in Lightning Experience, but you can’t display different Home pages assigned for specific apps and profiles. Upgrade Classic apps to Lightning apps in the App Manager to take advantage of Lightning Experience features.

- From Setup, enter Lightning App Builder in the Quick Find box, then select **Lightning App Builder**.
    
    After you save a page, click **Activate** from the Page Saved dialog, or click **Activation**.
- While editing a Lightning app, select the **Pages** tab, click **Open Page**, then click **Activation**.
- In Setup—Enter Home in the Quick Find box, then select **Home**.