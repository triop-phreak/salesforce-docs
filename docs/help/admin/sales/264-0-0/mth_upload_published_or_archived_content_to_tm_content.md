---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 595c882e44d6ebddb5d8d4cb93d1bf12b69e2066e1709112e67afbdc14fd426a
title: Import a Backpack into Trailmaker Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_upload_published_or_archived_content_to_tm_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8434b25049ee27d4bee504336daf016dedeed7171e1dd942c07d79b947558f8d
description: You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Import a Backpack into Trailmaker Content

You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8801e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">Content Creators</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8801e63 ">Create Content</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_important.png)

Important To import a trail and its modules, import the content in this order to maintain the relationship between content.

- Import the modules.
- Import the trail.

1. Find the backpack that you want to import. You can:
    
    - Access the backpack in your company’s version control system.
    - Download the latest released version of the backpack from Trailmaker Release. To learn more, see [Download a Backpack from Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_tm_release_download.htm&release=264.0.0&type=5 "From Trailmaker Release, you can download the backpack ZIP file for a module or trail published in your company’s enablement site. With this backpack, your content creators can easily access the latest released version of content the next time they want to update it.").
2. In the Trailmaker Content workspace, click **Add Content**, and select **Existing Content**.
    
    ![Add Content dropdown menu on the Trailmaker Content workspace, showing Existing Content selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_workspace_add_existing.png)
3. Drag the ZIP file to the Import Existing Content field.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note If you unzipped the backpack after you downloaded it, drag the unzipped module or trail folder to the Import Existing Content field. Or, click in the field, navigate to the module or trail folder on your computer, and upload it.
4. Click **Import**. A bar shows the progress while the files are uploading.
5. When the content finishes uploading, to return to the workspace page, click the back button ![Back arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_back_arrow.png).

The imported content appears in the workspace.

#### See Also

- [Considerations for Managing Content in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_workspace.htm&release=264.0.0&type=5 "In Trailmaker Content, your workspace is where you set up new trails or modules based on drafts that you already created and finalized in another collaboration tool. You can also import backpacks for trails and modules that other content creators have created.")
- [Backpacks for Trails and Modules](https://help.salesforce.com/s/articleView?id=sales.mth_backpacks_on_mytrailhead.htm&release=264.0.0&type=5 "A backpack is a ZIP file that contains your content’s source files that you can download, back up, or upload. An individual backpack can be up to 50 MB. You can download a backpack for content that’s in your local Trailmaker Content workspace, or download a backpack for content published from Trailmaker Release.")
- [Format Content in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_format_content_in_tm_content.htm&release=264.0.0&type=5 "As you work in Trailmaker Content, use the formatting toolbar to style the content of your units. Trailmaker saves your changes to the cloud every few seconds.")
- [Add Media in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_work_with_graphics_videos_in_tm_content.htm&release=264.0.0&type=5 "You can insert images and videos in your enablement content.")
- [Download a Backpack from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_download_content_from_tm_content.htm&release=264.0.0&type=5 "You can download the backpack ZIP file for a module or trail that’s in your Trailmaker Content workspace. Then, you can submit the backpack to your company’s version control system (VCS) so that other users can import the backpack into their own local Trailmaker Content workspace.")
- [Maintain Content with Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_maintain_content_with_tm_content.htm&release=264.0.0&type=5 "Use Trailmaker Content to keep your content current. For example, you can edit existing content to correct errors or update work processes. You also can add a unit to an existing module or add a module to an existing trail.")
- [Export All Published and Archived Content from an Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_content_export.htm&release=264.0.0&type=5 "To back up all content that’s been published or archived on your enablement site, you can quickly download backpacks of all published and archived trails and modules. This option is also useful when you want to transfer your content to another system.")