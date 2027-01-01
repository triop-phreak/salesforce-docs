---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25bb478787ed05529896e542c2a9a66bf732a5fb6d2e3adc480cc85d64a1100f
title: Restore Archived Content with Trailmaker Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_restore_archived_content_with_tm_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_restore_archived_content_with_tm_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fefed6e7bc2e20ea8d3d6d2c759f8ce946992a09d599b898b1a6013da9554f06
description: You can restore hidden content that you previously archived on your enablement site.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Restore Archived Content with Trailmaker Release

You can restore hidden content that you previously archived on your enablement site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24344e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">
              <ul>
                <li>Content Creators</li>

                <li>Release Managers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">Create Content</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">To upload content from Trailmaker Content to Trailmaker
              Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">
              <p>Create Content </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Releases</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24344e63 ">Manage Releases</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)

Note To restore a trail and all the modules in it, add the trail and each individual module to a release.

1. To add the items that you want to restore, complete the steps in [Add Items to a Release from Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_add_multiple_items_to_release_from_tm_release.htm&release=264.0.0&type=5 "You can add one or more items to a release from Trailmaker Release. Manually add items one at a time, or upload a CSV file that includes the full list of changes to process in the release. You can include up to 1,000 items in a release."). Specify the Restore operation for each item.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note When you restore content that was previously archived, use the same API name that the content used before it was archived.
2. Find the most recent version of the backpack for the module or trail that you want to restore.
    
    - Access the backpack in your company’s version control system.
    - Download the latest released version of the backpack from Trailmaker Release. To learn more, see [Download a Backpack from Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_tm_release_download.htm&release=264.0.0&type=5 "From Trailmaker Release, you can download the backpack ZIP file for a module or trail published in your company’s enablement site. With this backpack, your content creators can easily access the latest released version of content the next time they want to update it.").
3. Import the backpack to Trailmaker Content by completing the steps in [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.").
4. If necessary, edit the content.
5. In Trailmaker Content, add the content to the release by completing the steps in [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release."). This step ensures that the backpack for new or updated content is uploaded to the release.

When you publish the release, the archived content is restored on your enablement site.

#### See Also

- [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")
- [Publish Content with Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_publish_content_with_tm_release.htm&release=264.0.0&type=5 "After you test, proofread, and validate your content, you can publish the release's new or changed content to your enablement site.")