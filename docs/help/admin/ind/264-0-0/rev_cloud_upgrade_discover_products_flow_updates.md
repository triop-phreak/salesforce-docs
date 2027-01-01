---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0d5481ee35eb50e4def71e12d52792b72d9fdab453b73d4ba9ea42d416392c33
title: Discover Products Flow Updates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_discover_products_flow_updates.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_discover_products_flow_updates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2966abce03adcdb4279ffc9a0f19f777a017e0d1f9129e0f965fbde3cb5a9e37
description: If your org uses a custom Discover Products flow created before Winter ’27, then update the flow to use the upgraded group ramps to ensure business continuity when using Groups in quotes and orders.
products:
  - Revenue Cloud
release: "264"
---
# Discover Products Flow Updates

If your org uses a custom Discover Products flow created before Winter ’27, then update the flow to use the upgraded group ramps to ensure business continuity when using Groups in quotes and orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.product_catalog_product_catalog_management_permission_set_licenses.htm&amp;release=264.0.0&amp;type=5" title="Give users access to Product Catalog Management features. Review the supported products, editions, and permission sets for Product Catalog Management. Assign the prebuilt permission sets or custom permission set groups.">View supported products and editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205089e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205089e61 ">To update the Discover Products flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205089e61 ">Manage Flows</td>

          </tr>
        </tbody>
      </table>

## Set the discoverProductsContext Variable

Complete these steps to use the upgraded ramp support or for using Groups in quotes and orders.

1. From Setup, in the Quick Find box, enter Flows, and select it.
2. Open the custom Discover Products flow.
    
    In the Flow Builder, check if the Apex-Defined variable discoverProductsContext is available. If the variable is available, then edit the variable to select **Available for Input**.
3. If the variable isn't available, then click **New Resource**.
4. Select **Variable** as the resource type.
5. Enter discoverProductsContext as the API name.
6. Select **Apex-Defined** as the data type and **ProductConfig\_\_DiscoverProductsContext** as the Apex class.
7. Select **Available for Input**.
8. Click **Done**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip Refer to the Discovery Products flow to make sure that your customized flow is in sync with the latest update.

## Update the Flow Structure for Ramp Support

After setting the discoverProductsContext variable, you must complete these steps to use the upgraded group ramp support.

1. From Setup, in the Quick Find box, enter Flows, and select it.
2. Open the custom Discover Products flow.
3. Rearrange the nodes in the Discover Products flow.
    
    In your custom Discover Products flow, move the Ramped Group node so that it appears after the catalog selection node, and before the Product List node.
4. Configure the Select Ramp Segments node.
    1. Click the **Select Ramp Segments** node.
    2. Click the node again to open its settings.
    3. In Advanced, set the **Discover Products context** output variable to \_discoverProductsContext.
    4. Save the node.
5. Update the **Product List** node settings.
    1. Click the **Product List** node.
    2. In Advanced, locate the **Revisited Screen Values** field.
    3. Change the value from **Use values from when the user last visited this screen** to **Refresh inputs to incorporate changes elsewhere in the flow**.
    4. Save the node.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_tip.png)

Tip Refer to the Discovery Products flow to make sure that your customized flow is in sync with the latest update.