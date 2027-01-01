---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15b34a15cb26ab75404d8ac7139faaa2e257879e5f96cbe4fe80aab6ce296ae6
title: Delete a Filter from Your Enablement Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_delete_filters_from_products_category.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_delete_filters_from_products_category.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f8be5f5744cef4b8e1c7e193b4de722c6840dc0a1f0f4664a20a66b27dfd040
description: You can remove a filter in Trailmaker Settings. The filter is also deleted from the corresponding category picklist in Trailmaker Content. If you provided translations for the filter in other languages, those translations are also deleted.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Filter from Your Enablement Site

You can remove a filter in Trailmaker Settings. The filter is also deleted from the corresponding category picklist in Trailmaker Content. If you provided translations for the filter in other languages, those translations are also deleted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19477e63">User Roles</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles" class="slds-cell-wrap" style="vertical-align:top;" headers="d19477e63 ">This topic supports these enablement site
              roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19477e63 ">
              <ul>
                <li>Salesforce Admins</li>

                <li>Content Creators</li>

                <li>Release Managers</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The steps that you take to delete a filter from your enablement site depend on whether the filter is associated with content.

- If the filter is not associated with content, delete the filter in Trailmaker Settings.
- If the filter is associated with content, but not published, delete the unpublished release, then delete the filter in Trailmaker Settings.
- If the filter is associated with content and the content is published:
    
    1. Remove the filter from the content in Trailmaker Content.
    2. Preview the release, and confirm that the filter is no longer visible.
    3. Publish the revised content, with the filter removed, using Trailmaker Release.
    4. Delete the filter in Trailmaker Settings.
    
    You can’t delete the last filter in a category. Each category must have at least one filter.

After you delete a filter:

- Trailmaker Content users can’t assign the filter to modules or trails.
- Learners can’t sort published content or search results using the filter.
- Trail Tracker users can’t run reports based on the filter.

A filter that’s visible in Trailmaker but isn’t associated with a published module or trail isn’t visible to your enablement site users. A filter that’s associated only with content in an unpublished release also isn’t visible to your enablement site users. A filter is visible to your users only when it’s associated with at least one published module or trail.

- **[Delete a Filter from Trailmaker Settings](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_from_tm_settings.htm&release=264.0.0&type=5)**  
    When a filter is listed on the Filters page in Trailmaker Settings but isn’t associated with content, you can delete it from Trailmaker Settings. When you remove the filter, you also delete all its translations, and the filter is deleted from the corresponding category list in Trailmaker Content. A filter that’s listed in Trailmaker but isn’t associated with published content isn’t visible to your enablement site users.
- **[Delete a Filter That’s Associated with Content in an Unpublished Release](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_content_in_unpublished_release.htm&release=264.0.0&type=5)**  
    If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others.
- **[Delete a Filter That’s Associated with Published Content](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_published_content.htm&release=264.0.0&type=5)**  
    When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others.

#### See Also

- [Add a Custom Filter for Enablement Site Content](https://help.salesforce.com/s/articleView?id=sales.mth_add_filter_to_products_category.htm&release=264.0.0&type=5 "You can add custom filters for the Roles, Levels, and Products content categories that you apply to trails and modules. Making these changes can require different users to collaborate, such as an admins, content creators, and release managers.")
- [Find Content on an Enablement Site](https://help.salesforce.com/s/articleView?id=sales.mth_find_content.htm&release=264.0.0&type=5 "Learners can quickly find or search for content, including in-progress content, assigned content, or content marked as favorite.")