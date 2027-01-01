---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7996e9d519afc2f39041e75af6b6cb2f757c7dcabae7e1372970fdc123f753c1
title: Configure the Number of Facets Displayed
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_catalog_configure_the_number_of_facets_displayed.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_catalog_configure_the_number_of_facets_displayed.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ebbe796d8f9b6c457a5376208d54154caea223052c9f986981674cf507b59eb
description: You can now define a facet limit to control the number of dynamic facets shown on your Product Discovery list page. In addition, you can also define the number of values shown for each facet. This feature overrides the default display, ensuring only the specified number of facets are visible.
products:
  - Revenue Cloud
release: "264"
---
# Configure the Number of Facets Displayed

You can now define a facet limit to control the number of dynamic facets shown on your Product Discovery list page. In addition, you can also define the number of values shown for each facet. This feature overrides the default display, ensuring only the specified number of facets are visible.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70959e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70959e61 ">To build and rebuild indexes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70959e61 ">
              <p>
                <span>Manage Product Index and Search</span>
              </p>
              <p>AND</p>
              <p style="margin-bottom:0;">
                <span>View Product Catalog</span>
              </p>
            </td>

          </tr>
        </tbody>
      </table>

Before You Begin:

Check if the CommercesearchHighFacetlimit permission is set to true or false. If the permission is set to true, you can show a maximum of 35 facets. If the permission is set to false, you can show a maximum of 10 facets.

![Adjust the number of facets.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/pcm/product_catalog_adjust_facet_value.png)

1. From Setup, in the Quick Find box, enter Flows and select it.
2. Select **Discover Products**.
3. In the flow builder, select **Product List** screen element.
4. Select Product List Page Container component. Update the Maximum number of Facets and Maximum Values per Facet fields to specify the number of facets and values per facet respectively.
5. Save the changes.