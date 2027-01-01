---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101a73e1fa36dc279ffdf1f4b2adf2c784918d94daffe6424c7f96351ef87bb8
title: Add a Unit to an Existing Module
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_add_unit_to_existing_module.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_add_unit_to_existing_module.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e976083748c3caf1ced76eb7267facf7954c8bf4ca7ada03e55224e5c8dde26
description: You can add a unit to an existing module.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Add a Unit to an Existing Module

You can add a unit to an existing module.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21656e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">Content Creators</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21656e63 ">Create Content</td>

          </tr>
        </tbody>
      </table>

1. Find the backpack that you want to import. You can:
    
    - Access the backpack in your company’s version control system (VCS).
    - Download the latest released version of the backpack from Trailmaker Release. To learn more, see [Download a Backpack from Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_tm_release_download.htm&release=264.0.0&type=5 "From Trailmaker Release, you can download the backpack ZIP file for a module or trail published in your company’s enablement site. With this backpack, your content creators can easily access the latest released version of content the next time they want to update it.").
2. Import the module backpack into your Trailmaker Content workspace by completing the steps in [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.").
3. In the Trailmaker Content workspace, click the module title, or select **Edit** from the Actions menu for the module.
    
    ![Trailmaker Conent workspace, showing module titles and Actions menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_select_module.png)
4. On the module page, click **New Unit**.
    
    ![Module page in Trailmaker Content, showing New Unit button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_module_add_unit.png)
5. Enter your unit’s metadata and content.
    
    ![New unit page, showing Title, API Name, Time, and Points fields](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_newunit_page.png)
    
    1. Enter a unit title (1).
    2. Accept the suggested API name (2), or enter a unique name that you want to use instead.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note
        
        - A unit’s API name is used in URLs, so the API name is visible to learners.
        - Each unit API name must be [globally unique](https://help.salesforce.com/s/articleView?id=sales.mth_api_names_on_mytrailhead.htm&release=264.0.0&type=5 "Each content collection, release, trail, module, and unit on your enablement site has its own API name, which is a globally unique ID that references a content path in URLs.").
    3. For Points (3), enter the number of points that a learner earns by completing the unit’s quiz.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
        
        Note Effective September 2021, all points are automatically assigned to the General tag, and you can’t allocate points to different tags.
    4. For Time (4), enter your estimate for how many minutes it takes to complete the unit and quiz.
    5. To add the unit’s content, use the field below the formatting toolbar (5).
        
        ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)
        
        Tip We recommend that you paste only the unit’s text first, and then use the options on the formatting toolbar to insert images and videos.
    6. To add the unit’s quiz, click **New Assessment** (6). For help with quizzes, see [Create Quizzes in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_quizzes_in_tm_content.htm&release=264.0.0&type=5 "Each unit in a module ends with a quiz to gauge how well users absorbed the content. Taking the quiz is also how users earn points. You create each quiz from the unit page in Trailmaker Content.").
    7. To add another unit, click the back icon ![Back arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_back_arrow.png) (7) to return to the module page, click **New Unit**, and repeat these steps.
6. Add the revised module to an unpublished release by completing the steps in [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.").
7. Preview and publish the release.
8. Download the latest released version of the module backpack, and store it in your VCS.

#### See Also

- [API Names for Trails, Modules, and Units](https://help.salesforce.com/s/articleView?id=sales.mth_api_names_on_mytrailhead.htm&release=264.0.0&type=5 "Each content collection, release, trail, module, and unit on your enablement site has its own API name, which is a globally unique ID that references a content path in URLs.")
- [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.")
- [Format Content in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_format_content_in_tm_content.htm&release=264.0.0&type=5 "As you work in Trailmaker Content, use the formatting toolbar to style the content of your units. Trailmaker saves your changes to the cloud every few seconds.")
- [Add Media in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_work_with_graphics_videos_in_tm_content.htm&release=264.0.0&type=5 "You can insert images and videos in your enablement content.")
- [Create Quizzes in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_quizzes_in_tm_content.htm&release=264.0.0&type=5 "Each unit in a module ends with a quiz to gauge how well users absorbed the content. Taking the quiz is also how users earn points. You create each quiz from the unit page in Trailmaker Content.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")