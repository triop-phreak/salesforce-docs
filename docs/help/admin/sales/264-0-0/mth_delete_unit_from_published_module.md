---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5511395a6bab9dfac08be63632cec3f674fa4e7121bf74fe35a3b471066bd614
title: Delete a Unit from a Published Module
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_delete_unit_from_published_module.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_delete_unit_from_published_module.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bba83d28974820673acb7d98059a02c35efa0421cd3f6e52fa932e0447eb21f0
description: You can delete a unit from a published module.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Unit from a Published Module

You can delete a unit from a published module.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23603e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">Content Creators</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23603e63 ">Create Content</td>

          </tr>
        </tbody>
      </table>

1. Find the backpack that you want to import. You can:
    
    - Access the backpack in your company’s version control system (VCS).
    - Download the latest released version of the backpack from Trailmaker Release. To learn more, see [Download a Backpack from Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_tm_release_download.htm&release=264.0.0&type=5 "From Trailmaker Release, you can download the backpack ZIP file for a module or trail published in your company’s enablement site. With this backpack, your content creators can easily access the latest released version of content the next time they want to update it.").
2. Import the backpack into your Trailmaker Content workspace.
3. In the Trailmaker Content workspace, click the module title (1). Or, select **Edit** from the Actions menu for the module (2).
    
    ![Trailmaker Conent workspace, showing module titles and Actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_select_module.png)
4. On the module page, click the delete icon ![Trash can icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/delete_button.png) for the unit that you want to delete.
    
    ![Module page in Trailmaker Content, showing delete button for a unit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_module_delete_unit.png)
5. To confirm the deletion, click **Delete**.
6. Add the revised module to an unpublished release by completing the steps in [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.").
7. Preview and publish the release.
8. Download the latest released version of the module backpack, and store it in your VCS.

#### See Also

- [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Manage Releases with the Trailmaker Release App](https://help.salesforce.com/s/articleView?id=sales.mth_use_trailmaker_to_manage_releases.htm&release=264.0.0&type=5 "Prepare, preview, and publish new or changed content for your enablement site with the Trailmaker Release app. You can also update, archive, and restore content.")
- [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.")
- [Backpacks for Trails and Modules](https://help.salesforce.com/s/articleView?id=sales.mth_backpacks_on_mytrailhead.htm&release=264.0.0&type=5 "A backpack is a ZIP file that contains your content’s source files that you can download, back up, or upload. An individual backpack can be up to 50 MB. You can download a backpack for content that’s in your local Trailmaker Content workspace, or download a backpack for content published from Trailmaker Release.")