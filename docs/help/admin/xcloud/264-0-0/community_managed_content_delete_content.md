---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 434e1b91ff5b0f2c7690c504429418ac1bb0801cb0c98569456ac9189f907390
title: Delete Content from a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/community_managed_content_delete_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.community_managed_content_delete_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0603ea57cf96d6f933cbcc9df3bc2c999954ba7cf18478cc541a900ed461ebd
description: As your business grows and changes, so does your content. To keep your CMS workspace tidy, delete content. Deleting a content item removes all versions and variants of the item from your workspace. The procedure to delete content from an enhanced CMS workspace differs from the procedure to delete content from a CMS workspace.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Delete Content from a CMS Workspace

As your business grows and changes, so does your content. To keep your CMS workspace tidy, delete content. Deleting a content item removes all versions and variants of the item from your workspace. The procedure to delete content from an enhanced CMS workspace differs from the procedure to delete content from a CMS workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2890e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">To create, edit, or clone content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">Any CMS workspace contributor role</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">To tag or untag content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2890e75 ">
              <p>View Content Taxonomy</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

## Delete Content from an Enhanced CMS Workspace

In an enhanced CMS workspace, delete one or more content items and folders from the workspace’s content list. Delete both draft and published content items, and delete folders that contain content.

You can also delete a single content item from its detail page.

1. In the Digital Experiences app, open an enhanced CMS workspace.
2. Select items such as draft content, published content, or folders.
3. Click **Manage** | **Delete** and confirm the bulk action.
    
    ![Select and delete content and folders in bulk in an enhanced CMS workspace](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_delete_content.png)

Depending on the number of items you’re deleting, Salesforce handles the operation differently.

- When you delete fewer than 25 content items, they’re deleted immediately.
- When you delete 25 or more content items or at least one folder, Salesforce creates a deletion job, and the process can take a few minutes. You get an email when the deletion completes, or you can see the deletion progress on the Job Statuses page.

## Delete Content from a CMS Workspace

In a CMS workspace, delete a content item from its content detail page.

1. In the Digital Experiences app, open a CMS workspace.
2. Click the title of the content item to open its detail page.
3. Click **Delete**.

To restore any deleted content item to any CMS workspace, go to the Salesforce Recycle Bin within 15 days after deleting the content. After 15 days, Salesforce permanently deletes the content.