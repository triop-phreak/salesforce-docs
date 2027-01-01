---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f81ccbe65969b28d3652e7810e773aad90a8e59f05f79818fd41f7df8d86e422
title: Delete a Filter That’s Associated with Published Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_delete_product_filter_associated_with_published_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_published_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da3416d405a9e21e539d3a2291b0db42a77abd105a738148320ebc42fcf9a2d3
description: When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Filter That’s Associated with Published Content

When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3599e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">
              <ul>
                <li>Salesforce Admins</li>

                <li>Content Creators</li>

                <li>Release Managers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">To manage filters in Trailmaker Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">Manage Site Settings</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">To create and edit content with Trailmaker Content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">Create Content</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">To upload content from Trailmaker Content to Trailmaker
              Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">
              <p>Create Content </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Releases</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">Manage Releases</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">To view the full release preview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3599e63 ">Preview Release</td>

          </tr>
        </tbody>
      </table>

If you try to delete a filter in Trailmaker Settings that’s associated with published content, Trailmaker shows you which content still uses the filter. For example, you want to delete the product filter Nighttime Face Creams, which is associated with published content.

![Window\_prompting\_user\_to\_delete\_filter\_from\_published\_content](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_settings_cant_delete_filter_published_content.png)

1. From your version control system, download the backpack ZIP file for each module and trail that the filter is assigned to.
2. Import each backpack into Trailmaker Content.
3. Delete the filter Nighttime Face Creams (1) from each module and trail. Ensure that at least one valid filter from the same category, in this case Nighttime Serenity Creams (2), remains for each module and trail.
    
    ![Module page in Trailmaker Content, showing one product filter to delete and a second to keep](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/tm_content_delete_product_from_module.png)
4. Add each module and trail to an unpublished release.
    
    When you preview the release, the deleted filter Nighttime Face Creams no longer appears on the list of filters applied to the module or trail.
    
    ![Module page in preview mode on Sales Enablement, showing that the deleted filter is gone from the list of filters associated with the module](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/mytrailhead/images/preview_mode_module_filters_list.png)
    
    The filter is also no longer visible in the page headers on the Modules and Trails pages on your enablement site.
5. Publish the release.
    
    After you publish the release, it can take a few minutes for the changes to take effect on your enablement site. When they do, the filter and all translations of it are removed from your enablement site. Learners can no longer use that filter to sort content or search results.
6. In Trailmaker Settings, delete the filter.
    
    If Trailmaker prompts you to delete your unpublished releases, follow the steps in [Delete a Filter That’s Associated with Content in an Unpublished Release](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_content_in_unpublished_release.htm&release=264.0.0&type=5 "If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others."). Then you can delete the filter from Trailmaker Settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note You can’t delete the last filter in a category. Each category must have at least one filter.

#### See Also

- [Revise Existing Content with Trailmaker Content](https://help.salesforce.com/s/articleView?id=sales.mth_revise_content_with_tm_content.htm&release=264.0.0&type=5 "In Trailmaker Content, you can update content, correct errors, or revise metadata, such as a content title or applied filters.")
- [Manage Releases with the Trailmaker Release App](https://help.salesforce.com/s/articleView?id=sales.mth_use_trailmaker_to_manage_releases.htm&release=264.0.0&type=5 "Prepare, preview, and publish new or changed content for your enablement site with the Trailmaker Release app. You can also update, archive, and restore content.")
- [Delete a Filter from Trailmaker Settings](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_from_tm_settings.htm&release=264.0.0&type=5 "When a filter is listed on the Filters page in Trailmaker Settings but isn’t associated with content, you can delete it from Trailmaker Settings. When you remove the filter, you also delete all its translations, and the filter is deleted from the corresponding category list in Trailmaker Content. A filter that’s listed in Trailmaker but isn’t associated with published content isn’t visible to your enablement site users.")
- [Delete a Filter That’s Associated with Content in an Unpublished Release](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_content_in_unpublished_release.htm&release=264.0.0&type=5 "If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others.")