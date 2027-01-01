---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 00986dc9172959ecda44d7945bb5b7b5721bf25f60ae9d23ba4765c702c2c2ef
title: Manage a Manual Collection
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_collections_manual_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_collections_manual_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8592c2b4f171196ecdc24db9dd1d5e15443c8b0fe0a081cc9b50aa30bad7d59
description: Create manual collections that provide a curated, static grouping of up to 50 items of a single content type in enhanced CMS workspaces. To add new content to the static collection, edit the collection. You can publish, unpublish, and delete manual collections.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Manage a Manual Collection

Create manual collections that provide a curated, static grouping of up to 50 items of a single content type in enhanced CMS workspaces. To add new content to the static collection, edit the collection. You can publish, unpublish, and delete manual collections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10665e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10665e60 ">To create, edit, and delete manual collections in a CMS workspace:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10665e60 ">Any CMS workspace contributor role</td>
          </tr>
        </tbody>
      </table>

1. In the Digital Experiences app, open an enhanced CMS workspace.
2. Click **Add** and select **Collection**.
3. Click **Manual Collection**.
4. Enter a title and a collection description, and select the content type.
5. To create the collection, add at least one content item.
6. Click **Add content to collection**.
    
    The content picker displays the content that you can add to the collection. You can add up to 50 content items that match the collection’s content type and reside in the same CMS workspace. A tally of your selected items displays at the top of the list.
7. Click the **+** next to the items that you want to add, and click **Add**.
8. Reorder the content items in the list as needed by using the action menu in each row, and then save your changes.
9. To edit the title, description, or to change a content item, select the collection from the workspace, click **Edit**, and then save your changes.
10. To publish, unpublish, or delete a collection, open the collection for edit.
    - To make the collection available in your channels, click **Publish**.
    - You can unpublish a collection that isn’t being used by other records. To make the collection unavailable in your channels, click **Unpublish**.
    - To delete an unpublished collection but not the content items within the collection, click **Delete**.

![Screenshot of content picker for collections.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_content_collection_picker_enhanced.png)