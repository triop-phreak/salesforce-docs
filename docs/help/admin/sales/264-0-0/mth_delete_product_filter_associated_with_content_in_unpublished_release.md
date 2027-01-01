---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8e996f939aac3c5bf3e7fbec6514b55e896de52439f6b33ecbdc4a2d5c52a55
title: Delete a Filter That’s Associated with Content in an Unpublished Release
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_delete_product_filter_associated_with_content_in_unpublished_release.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_content_in_unpublished_release.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ccc522c0bb1655798a7f7fdfbd23113e698ba7f9069c91c72beb01470de6cfb
description: If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Filter That’s Associated with Content in an Unpublished Release

If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23089e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">
              <ul>
                <li>Salesforce Admins</li>

                <li>Release Managers</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">To manage filters in Trailmaker Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">Manage Site Settings</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">To create and manage releases with Trailmaker Release:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23089e63 ">Manage Releases</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_tip.png)

Tip To keep your workflow simple, we recommend that you delete filters from Trailmaker Settings only when you don’t have unpublished releases across all content collections. In general, we recommend that you have only one unpublished release per content collection at one time. This strategy can help you manage changes in metadata between releases. To learn more, see [Considerations for Managing Releases](https://help.salesforce.com/s/articleView?id=sales.mth_how_releases_work.htm&release=264.0.0&type=5 "A release specifies the list of the modules and trails that you want to publish together at the same time. You can publish a module or trail only if it’s added to a release. Before you start lining up your planned releases, review some important guidelines about how releases work in Trailmaker.").

1. In Trailmaker Release, select the content collection that contains the unpublished release.
2. From the Actions menu for the unpublished release, select **Delete**.
3. Confirm the deletion.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note When you delete a release, you can’t undo this action.
4. Repeat these steps for each unpublished release in each content collection.
5. When no unpublished releases remain in any content collection, go to Trailmaker Settings and delete the filter.
    
    If Trailmaker also prompts you to delete the filter from published content, follow the steps in [Delete a Filter That’s Associated with Published Content](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_published_content.htm&release=264.0.0&type=5 "When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others."). Then you can delete the filter from Trailmaker Settings.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note You can’t delete the last filter in a category. Each category must have at least one filter.

After you delete the filter from Trailmaker Settings, you can re-create your releases in Trailmaker Release and restore their release lists.

#### See Also

- [Manage Releases with the Trailmaker Release App](https://help.salesforce.com/s/articleView?id=sales.mth_use_trailmaker_to_manage_releases.htm&release=264.0.0&type=5 "Prepare, preview, and publish new or changed content for your enablement site with the Trailmaker Release app. You can also update, archive, and restore content.")
- [Delete a Filter That’s Associated with Published Content](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_published_content.htm&release=264.0.0&type=5 "When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others.")
- [Delete a Filter from Trailmaker Settings](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_from_tm_settings.htm&release=264.0.0&type=5 "When a filter is listed on the Filters page in Trailmaker Settings but isn’t associated with content, you can delete it from Trailmaker Settings. When you remove the filter, you also delete all its translations, and the filter is deleted from the corresponding category list in Trailmaker Content. A filter that’s listed in Trailmaker but isn’t associated with published content isn’t visible to your enablement site users.")