---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: adf36622d1b04889f8244115d26f88467fbc7d1f93e6a9a51a355a60b5be0682
title: Share Content Across Enhanced CMS Workspaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_cmsworkspace-edit.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_cmsworkspace-edit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40e19e61910a88182e4062c8b78b842c21d91f2751c12e6ed55a01e48af436b3
description: Save time and space when you share content across enhanced CMS workspaces, and reuse content between workspaces without duplicating records. Work with content shared from a source workspace to a target workspace in the Shared with Workspaces folder. After workspaces are shared, you can make copies of a shared content record and save it to a folder in a target enhanced CMS workspace.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Share Content Across Enhanced CMS Workspaces

Save time and space when you share content across enhanced CMS workspaces, and reuse content between workspaces without duplicating records. Work with content shared from a source workspace to a target workspace in the Shared with Workspaces folder. After workspaces are shared, you can make copies of a shared content record and save it to a folder in a target enhanced CMS workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8146e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">To create a workspace in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create CMS Workspaces and Channels</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">To delete an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">A CMS workspace contributor role of content admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">To manage workspace details, content, contributors, languages, folders, and
              channels in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">
              <p>A CMS workspace contributor role of content admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;">if adding
                Experience Cloud site channels, Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">To share or unshare an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8146e66 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
        </tbody>
      </table>

To share and unshare content created in one workspace (source) to a target workspace, you must be a content admin or content manager in both the source and target workspaces. When you share a workspace, all items in the source workspace, including drafts, are accessible to the target workspace.

To modify and delete shared content, you must be a content admin, content manager, or content author in the source workspace. To publish and unpublish shared content, you must be a content admin or content manager in the source workspace.

When you share a source workspace, its published content becomes available to all channels in the target workspace. Similarly, when you unshare a source workspace with a target workspace, its content items become unavailable in the target workspace and are unpublished. The content is then unavailable to channels in the target workspace and unavailable to other content items in the target workspace that reference it.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note All the content included in a manual collection must belong to the same source workspace. When you create a manual collection, shared content is hidden from the content picker.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. On the Digital Experiences Home tab, find the workspace in the All CMS Workspaces table.
3. To open the enhanced CMS workspace, click the workspace name.
4. Click **![Workspace Settings Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png)**, and then select **Workspace Sharing**.
5. Move the target workspace from the Unshared column to the Shared column, and save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_example.png)

Example

You have three enhanced CMS workspaces in your org, named Space A, Space B, and Space C. You share content from Space A (source) to Space B (target), and from Space B (source) to Space C (target).

When you share Space A to Space B, you can add an image in Space A to a news piece in Space B. When you publish the news article, the image is published, and the news article and image are both available to Space B’s channels. But if you share Space B to Space C before you publish the news article, then publishing the news piece to Space C’s channels doesn’t publish the image. Instead, you must share Space A to Space C, and then publish the image.

To work with shared content, visit the target workspace and open the Shared with Workspaces folder. To see a list of workspaces that use a particular content item, open the Usage Info tab of the content detail page.

#### See Also

- [Create and Manage CMS Content](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_create_manage.htm&release=264.0.0&type=5 "Create and edit content in your CMS and enhanced CMS workspaces without changing what's live in your CMS channels. In enhanced CMS workspaces, clone existing content records of any type, including the content's variants.")