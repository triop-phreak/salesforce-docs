---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5c2016e447e90f21934c3d72c0d4344e01a6acf8a87156ee24d1010f025e2f7
title: Working with CMS Workspaces in Business Units
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_bu_working_with_cms_workspaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_working_with_cms_workspaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4edbb308654715a98b133a05eaafe31837982ae1d09c548cb3a059cac049b4
description: When you create, organize, and share content in a marketing CMS workspace, keep these business unit considerations in mind.
products:
  - Marketing
release: "264"
---
# Working with CMS Workspaces in Business Units

When you create, organize, and share content in a marketing CMS workspace, keep these business unit considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Advanced</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96785e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96785e69 ">To create or add a marketing workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96785e69 ">
              <p style="margin-bottom:0;">Marketing Cloud Admin permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

- You can relate marketing workspaces to a business unit only in Setup.
- To make most personalization features available in a workspace, relate it to a business unit. Specifically, this action makes dynamic content and merge fields based on a data graph or the unified individual available to emails. And it makes all merge fields available to landing pages.
- You can share content from a source workspace only to target workspaces in the same business unit. If the source workspace isn't related to a business unit, you can share its content to any target workspace.
- You can copy content from your workspace and post it to common assets. Members of any business unit can then copy the content to their workspace. See [Distribute Content with Common Assets](https://help.salesforce.com/s/articleView?id=mktg.mktg_bu_post_content_to_common_assets.htm&release=264.0.0&type=5 "Use common assets to make high-performing content available across business units. Post content to common assets, and members from other business units can copy that content to their own workspace.").

For more information, see [Organize and Share Content in a Marketing Workspace](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_workspaces.htm&type=5&language=en_US).

## Create a Marketing Workspace in a Business Unit

Create a marketing workspace for your business unit in Setup. If you create a marketing workspace in the Marketing app or Digital Experiences app, you must then relate it to a business unit. You can't delete a workspace after it's assigned to a business unit.

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units list page, select a business unit.
3. Click **Marketing CMS Workspaces**, and then click **New**.
4. Add a workspace name, API name, and description. You can't change the API name later.
5. Select a default language, and then click **Finish**.
6. To edit other workspace settings, select the workspace from the list to open it in Marketing Cloud Next.

## Add a Marketing Workspace to a Business Unit

A marketing workspace can be mapped only to one business unit, and you can't change this relationship later. To allow workspace sharing, add the workspaces to the same business unit.

1. From Setup, in the Quick Find box, enter Business Units and select it.
2. From the Business Units list page, select a business unit.
3. Click **Marketing CMS Workspaces** to expand the list of workspaces, and then click **Add**.
4. Select one or more workspaces, and then click **Next**.
5. Review and confirm the details of your change, and then click **Done**.
6. Click **Done** again.