---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5a8397dd2e18f089a9e5e7ff889e96cba19dbc68e6ae611ad5ebc30f309f253
title: Delete a Filter from Trailmaker Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/mth_delete_product_filter_from_tm_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_from_tm_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 416297606df5bf67e12d728afb511cef1822903a600eda613e731409386b1850
description: When a filter is listed on the Filters page in Trailmaker Settings but isn’t associated with content, you can delete it from Trailmaker Settings. When you remove the filter, you also delete all its translations, and the filter is deleted from the corresponding category list in Trailmaker Content. A filter that’s listed in Trailmaker but isn’t associated with published content isn’t visible to your enablement site users.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Delete a Filter from Trailmaker Settings

When a filter is listed on the Filters page in Trailmaker Settings but isn’t associated with content, you can delete it from Trailmaker Settings. When you remove the filter, you also delete all its translations, and the filter is deleted from the corresponding category list in Trailmaker Content. A filter that’s listed in Trailmaker but isn’t associated with published content isn’t visible to your enablement site users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4390e63">User Roles and
              Permissions</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">
              <strong>Enablement Site User Roles</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">This topic supports these enablement site roles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">Salesforce Admins</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">
              <strong>Required System Permissions</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="User Roles and Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">To manage filters in Trailmaker Settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4390e63 ">Manage Site Settings</td>

          </tr>
        </tbody>
      </table>

1. In Trailmaker Settings, select the category that contains the filter that you want to delete: Roles, Levels, or Products.
2. Click the filter’s Actions menu, and select **Delete**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-mytrailhead-264-0-0-production-enus/10ad822e-c80e-4ca0-ba38-263b2c92b510/images/icon_note.png)
    
    Note You can’t delete the last filter in a category. Each category must have at least one filter.
3. In the confirmation window, click **Delete**.

The filter is removed from the category lists in Trailmaker Settings and Trailmaker Content.

#### See Also

- [Delete a Filter That’s Associated with Content in an Unpublished Release](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_content_in_unpublished_release.htm&release=264.0.0&type=5 "If you have an unpublished release with content that still uses a filter that you want to delete, Trailmaker prevents you from deleting the filter from Trailmaker Settings. After you delete all unpublished releases from all content collections, you can then delete the filter. Coordinating this action can require collaborating with admins, writers, release managers, and others.")
- [Delete a Filter That’s Associated with Published Content](https://help.salesforce.com/s/articleView?id=sales.mth_delete_product_filter_associated_with_published_content.htm&release=264.0.0&type=5 "When a filter is associated with published content, you must delete the filter from the published content before you can delete it from Trailmaker. In this case, deleting the filter requires changes in Trailmaker Content, Trailmaker Release, and Trailmaker Settings. Coordinating this change can require collaboration among admins, writers, release managers, and others.")