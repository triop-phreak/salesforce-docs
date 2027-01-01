---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c174e3316845b29957a84670eb19ebc89f5b3c395685e1fd0739df149caf53d
title: Create Content with the Trailmaker Content App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_use_trailmaker_to_create_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_use_trailmaker_to_create_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8fe79cc461f718a5c2aa9109bf26cacd4e5dddd51871e17a8e27fc51f54335d
description: After writers finalize your company’s learning content, move your draft to Trailmaker Content. Create metadata for the trails, modules, and units that you want to publish, and format your unit content. You also use Trailmaker Content to maintain published content.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create Content with the Trailmaker Content App

After writers finalize your company’s learning content, move your draft to Trailmaker Content. Create metadata for the trails, modules, and units that you want to publish, and format your unit content. You also use Trailmaker Content to maintain published content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3049e61">User Roles</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d3049e61 ">This topic supports these enablement site
            roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3049e61 ">Content Creators</td>

        </tr>
      </tbody>
    </table>

- **[Considerations for Managing Content in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_workspace.htm&release=264.0.0&type=5)**  
    In Trailmaker Content, your workspace is where you set up new trails or modules based on drafts that you already created and finalized in another collaboration tool. You can also import backpacks for trails and modules that other content creators have created.
- **[API Names for Trails, Modules, and Units](https://help.salesforce.com/s/articleView?id=sales.mth_api_names_on_mytrailhead.htm&release=264.0.0&type=5)**  
    Each content collection, release, trail, module, and unit on your enablement site has its own API name, which is a globally unique ID that references a content path in URLs.
- **[Metadata for Trails, Modules, and Units](https://help.salesforce.com/s/articleView?id=sales.mth_metadata_on_mytrailhead.htm&release=264.0.0&type=5)**  
    When you create trails, modules, and units, you also create metadata about your content, such as the title, description, and target audience. Learners can filter the content on your enablement site based on the metadata values you assign.
- **[Backpacks for Trails and Modules](https://help.salesforce.com/s/articleView?id=sales.mth_backpacks_on_mytrailhead.htm&release=264.0.0&type=5)**  
    A backpack is a ZIP file that contains your content’s source files that you can download, back up, or upload. An individual backpack can be up to 50 MB. You can download a backpack for content that’s in your local Trailmaker Content workspace, or download a backpack for content published from Trailmaker Release.
- **[Create Content Quickly with Content Templates](https://help.salesforce.com/s/articleView?id=sales.mth_content_kits.htm&release=264.0.0&type=5)**  
    Add learning content to your company’s enablement site without creating trails, modules, and units from scratch. To immediately add quality content to your enablement site, we recommend that you download Salesforce content templates (formerly content kits). Content templates provide finished modules on topics that are applicable to any company. For example, add content about sales and service strategies, inclusiveness and diversity, or collaboration in a virtual workplace.
- **[Create a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_module_in_tm_content.htm&release=264.0.0&type=5)**  
    A module can stand alone or be a part of a trail. When you’re ready to create a module and its units, move the final draft of your content from a word processor into Trailmaker Content.
- **[Preview a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_preview.htm&release=264.0.0&type=5)**  
    Preview a module and units that you’re working on in your local Trailmaker Content workspace, and share the preview with collaborators. This preview provides an opportunity for content creators and collaborators to review formatted content before it’s added to a release. The preview is read-only, limited to one module, and isn’t available for a trail.
- **[Create a Trail in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_trail_in_tm_content.htm&release=264.0.0&type=5)**  
    You can create a trail and add modules from the Trailmaker Content workspace.
- **[Download a Backpack from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_download_content_from_tm_content.htm&release=264.0.0&type=5)**  
    You can download the backpack ZIP file for a module or trail that’s in your Trailmaker Content workspace. Then, you can submit the backpack to your company’s version control system (VCS) so that other users can import the backpack into their own local Trailmaker Content workspace.
- **[Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5)**  
    You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.
- **[Format Content in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_format_content_in_tm_content.htm&release=264.0.0&type=5)**  
    As you work in Trailmaker Content, use the formatting toolbar to style the content of your units. Trailmaker saves your changes to the cloud every few seconds.
- **[Add Media in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_work_with_graphics_videos_in_tm_content.htm&release=264.0.0&type=5)**  
    You can insert images and videos in your enablement content.
- **[Create Quizzes in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_quizzes_in_tm_content.htm&release=264.0.0&type=5)**  
    Each unit in a module ends with a quiz to gauge how well users absorbed the content. Taking the quiz is also how users earn points. You create each quiz from the unit page in Trailmaker Content.
- **[Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5)**  
    After you create your module and quizzes and assign all the necessary metadata, add the content to a release.

#### See Also

- [Preview a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_preview.htm&release=264.0.0&type=5 "Preview a module and units that you’re working on in your local Trailmaker Content workspace, and share the preview with collaborators. This preview provides an opportunity for content creators and collaborators to review formatted content before it’s added to a release. The preview is read-only, limited to one module, and isn’t available for a trail.")
- [Preview a Release in Trailmaker Release](https://help.salesforce.com/s/articleView?id=sales.mth_preview_content_on_mytrailhead.htm&release=264.0.0&type=5 "Your content stakeholders can preview all the new or changed trails and modules that you plan to publish in a release. The full release preview shows new or changed content in the context of all published content in your company’s enablement site. Only users with the appropriate permission can access the full release preview.")