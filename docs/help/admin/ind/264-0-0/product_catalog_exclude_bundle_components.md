---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b313675aab6e39b015ea6d362905977424e9a709d5c36fc04c50f11acb89c145
title: Exclude Bundle Components From Product Selection at Run Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_exclude_bundle_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_exclude_bundle_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ce19456b0a1c81516564a13dad03ffb9bc5698c0420a4ac9567972123877aa3
description: To make certain products, groups, or classifications unavailable for selection at run time, you can exclude them from the product bundle. This exclusion doesn’t delete the product, it only hides the product from the user at run time. Exclusions are in the context of the root product bundle that you’re in.
products:
  - Revenue Cloud
release: "264"
---
# Exclude Bundle Components From Product Selection at Run Time

To make certain products, groups, or classifications unavailable for selection at run time, you can exclude them from the product bundle. This exclusion doesn’t delete the product, it only hides the product from the user at run time. Exclusions are in the context of the root product bundle that you’re in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113997e62">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113997e62 ">To exclude components:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113997e62 ">
              <span>Manage Product Catalog</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113997e62 ">To use the structure tab:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113997e62 ">
              <span>ARC Access permission set</span>
            </td>

          </tr>
        </tbody>
      </table>

Excluding products is useful when you need to temporarily restrict a product from being sold, while still keeping it as part of the bundle for use later. Once the restriction period ends, a product manager can restore the product's availability.

For example, a medical device manufacturer sells a patient monitoring system including sensors, a display unit, and connection cables. If there's an unexpected disruption in the supply chain for a specific type of connection cable, the product manager can temporarily exclude that cable component from the bundle configuration. This prevents sales reps from quoting systems that cannot be fully fulfilled due to the supply shortage.

To exclude a bundle component from product selection at run time, follow these instructions:

1. From the Product Catalog Management app’s home page, click **Products.**
2. From the Product list view page, click the bundled product that contains the group or product component that you want to exclude from the product bundle.
3. Go to the Structure tab.
4. Click the product tile, product classification tile, or the group tile at the second level in the product hierarchy.
    
    The first product in the bundle hierarchy is the root product. The products and groups at the first level are the immediate child components of the root product. You can exclude products, product classifications, and groups from the second level in the product hierarchy and beyond.
5. Click ![The exclude icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_exclude_icon.png).
    
    Excluding a group automatically excludes all the components under that group.
    
    ![Exclude components at the second level](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_exclude_component.png)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note You can’t edit or override the cardinality of an excluded component.

To include an excluded product or group, click **Restore Default Cardinality**. You can also click the ![The include icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_include_icon.png) to include the product or group.

![Include icon to include an excluded component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_include_component_icon.png)