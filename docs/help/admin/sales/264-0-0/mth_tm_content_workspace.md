---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 05d0c9069beb70ee2840d2921f482ff4f74e9d02941d11cacf5bc1fc6d906602
title: Considerations for Managing Content in Trailmaker Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_tm_content_workspace.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_tm_content_workspace.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca171f2ecef5caf114477bbf723d5f9523c123011d70d90c8ff36052f8a65fbe
description: In Trailmaker Content, your workspace is where you set up new trails or modules based on drafts that you already created and finalized in another collaboration tool. You can also import backpacks for trails and modules that other content creators have created.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Considerations for Managing Content in Trailmaker Content

In Trailmaker Content, your workspace is where you set up new trails or modules based on drafts that you already created and finalized in another collaboration tool. You can also import backpacks for trails and modules that other content creators have created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4728e61">User Roles and
            Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">
            <strong>Enablement Site User Roles</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">This topic supports these enablement site
            roles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">Content Creators</td>

        </tr>
        <tr class="">
          <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">
            <strong>Required System Permissions</strong>
          </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">To create and edit content with Trailmaker Content:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4728e61 ">Create Content</td>

        </tr>
      </tbody>
    </table>

## Collaborate on Content

Your workspace is local only to you, and other collaborators can’t access the content that you created or imported there. To enable collaboration with other users who have their own local workspaces, use these techniques:

Manage backpacks in a version control system (VCS)

Each time you finish a round of updates, download your content’s backpack, and submit it to a VCS. You can download a backpack from your Trailmaker Content workspace or from the Released Content tabs in Trailmaker Release. Another collaborator can then access the backpack, modify it, and check it back into the VCS. You can then access the same backpack and import it into your workspace. A VCS provides a way for collaborators to manage access to content, track changes between versions, and revert to older versions.

Delete content from work local workspace

Ensure that you and other collaborators are always importing the latest version from the VCS. Otherwise, one user can unintentionally persist the version from their local workspace in between rounds of collaboration, which can overwrite changes that other collaborators have made.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip Before you begin working with trails and modules in Trailmaker Content, we recommend that you author, review, and finalize drafts of your content in a word processor or collaboration tool.

If you’re collaborating with other users on content in the same release cycle, we recommend that you always follow this process.

1. Set up the first iteration of your content.
    1. In your local Trailmaker Content workspace, create trails or modules.
    2. Optionally, preview the modules in Trailmaker Content.
    3. Download the backpacks of your trails or modules from Trailmaker Content.
    4. Submit the backpacks to your company’s VCS.
    5. Delete the trails or modules from your workspace.
2. Share your version of the content with a collaborator to make updates.
    1. The collaborator gets the backpacks from your company’s VCS.
    2. The collaborator imports the backpacks into their local Trailmaker Content workspace.
    3. The collaborator edits the content.
    4. The collaborator previews the content in Trailmaker Content.
    5. The collaborator downloads the updated backpacks from Trailmaker Content.
    6. The collaborator submits the updated backpacks to your company’s VCS.
    7. The collaborator deletes the trails or modules from their local workspace.
3. When the content is ready to be a published, a release manager—a user with the Manage Releases permission—gets the final version of your content ready for publication.
    1. The release manager gets the backpacks from your company’s VCS.
    2. The release manager imports the backpacks into their own local Trailmaker Content workspace.
    3. The release manager adds the content to an unpublished release and completes other prerelease activities, such as previewing the release and correcting errors and warnings.
    4. The release manager publishes the release.
    5. The release manager downloads the backpacks of the latest, published version of content from Trailmaker Release. Then, the release manager submits the backpacks to your company’s VCS.
    6. The release manager deletes the trails or modules from their local workspace.

For more information about the steps of this process, check out:

- [Create a Trail in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_trail_in_tm_content.htm&release=264.0.0&type=5 "You can create a trail and add modules from the Trailmaker Content workspace.")
- [Create a Module in Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_create_module_in_tm_content.htm&release=264.0.0&type=5 "A module can stand alone or be a part of a trail. When you’re ready to create a module and its units, move the final draft of your content from a word processor into Trailmaker Content.")
- [Backpacks for Trails and Modules](https://help.salesforce.com/s/articleView?id=sales.mth_backpacks_on_mytrailhead.htm&release=264.0.0&type=5 "A backpack is a ZIP file that contains your content’s source files that you can download, back up, or upload. An individual backpack can be up to 50 MB. You can download a backpack for content that’s in your local Trailmaker Content workspace, or download a backpack for content published from Trailmaker Release.")
- [Create Content Quickly with Content Templates](https://help.salesforce.com/s/articleView?id=sales.mth_content_kits.htm&release=264.0.0&type=5 "Add learning content to your company’s enablement site without creating trails, modules, and units from scratch. To immediately add quality content to your enablement site, we recommend that you download Salesforce content templates (formerly content kits). Content templates provide finished modules on topics that are applicable to any company. For example, add content about sales and service strategies, inclusiveness and diversity, or collaboration in a virtual workplace.")
- [Download a Backpack from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_download_content_from_tm_content.htm&release=264.0.0&type=5 "You can download the backpack ZIP file for a module or trail that’s in your Trailmaker Content workspace. Then, you can submit the backpack to your company’s version control system (VCS) so that other users can import the backpack into their own local Trailmaker Content workspace.")
- [Import a Backpack into Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_upload_published_or_archived_content_to_tm_content.htm&release=264.0.0&type=5 "You can add learning content into your workspace from a backpack ZIP file that you saved or downloaded. This workflow is helpful when you want to collaborate on content that other content creators started in their own workspace. Or, follow these steps when you want to update published content or restore archived content. You can also import a content template that you downloaded.")
- [Add Content to a Release from Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_content_to_release_from_tm_content.htm&release=264.0.0&type=5 "After you create your module and quizzes and assign all the necessary metadata, add the content to a release.")

## Delete Content

To delete content from your workspace, select **Delete** from the content’s Actions menu.

![Trailmaker Content workspace, showing actions menu for a module](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_workspace_actionsmenu.png)

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_warning.png)

Warning You can’t undo a deletion. We recommend that you always download the content’s backpack and save it in your company’s VCS before you delete content from your workspace.

## Save Content

Trailmaker Content saves your changes to the cloud every few seconds, and it shows a timestamp for when your work was most recently saved. You can’t revert to an earlier version of a trail or module, but you can use the undo function when editing a unit.

#### See Also

- [External Tools and Dependencies for an Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_set_up_version_control_system.htm&release=264.0.0&type=5 "To create and publish content, your company relies on a few resources outside of your enablement site.")
- [Maintain Content with Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_maintain_content_with_tm_content.htm&release=264.0.0&type=5 "Use Trailmaker Content to keep your content current. For example, you can edit existing content to correct errors or update work processes. You also can add a unit to an existing module or add a module to an existing trail.")