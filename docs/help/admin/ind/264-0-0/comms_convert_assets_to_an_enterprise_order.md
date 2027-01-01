---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ae11760879e0235ab22b9b2ad60ace54c9ddcb767e1e710c9699dc6dba7688a
title: Convert Assets to an Enterprise Order (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_convert_assets_to_an_enterprise_order.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_an_enterprise_order.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8410ec0e017391374b8ad17046f8409c9973212f697f9d2fe3ac372ad67b4033
description: Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.
products:
  - Communications
release: "264"
---
# Convert Assets to an Enterprise Order (Managed Package)

Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management</td></tr></tbody></table>

- **[Convert a Single Asset](https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_an_enterprise_order.htm&release=264.0.0&type=5)**  
    Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.
- **[Convert Multiple Assets at Once](https://help.salesforce.com/s/articleView?id=ind.comms_convert_assets_to_an_enterprise_order.htm&release=264.0.0&type=5)**  
    Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.

## Convert a Single Asset

Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113955e184">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e184 ">View assets in the Asset Viewer</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e184 ">
                  <p style="margin-bottom:0;">Read on Asset</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e184 ">Convert assets to an enterprise order</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e184 ">
                  <p style="margin-bottom:0;">ESMAddAssetInEnterpriseOrder</p>
                </td>

              </tr>
            </tbody>
          </table>

Confirm that your admin has enabled the ESMAddAssetInEnterpriseOrder custom permission in your assigned permission set or profile. If you don't have this permission, the Change to Order action isn't available to you.

Identify the account and the assets you want to migrate, whether a single asset or multiple assets.

1. From the account's Asset Viewer, find the asset that you want to convert.
2. Open the row's action menu and select **Change to Order**.
3. In the Add assets to enterprise order dialog, select a tab to indicate whether you're creating a new enterprise order or adding to an existing one:
    
    - **New Enterprise Order**: Enter an order name and select a Price List.
    - **Existing Enterprise Order**: Search for and select an enterprise order. Only enterprise orders in a valid state appear in the list.
4. Select **Save & Continue**.
    
    This button stays disabled until you complete all required fields.

## Convert Multiple Assets at Once

Convert one or more of your existing assets into a new or existing enterprise order directly from the Asset Viewer.

### Required Editions

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/communications/images/media_package_icon.png) _This feature is part of the Communications Cloud managed package._

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Enterprise Sales Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113955e358">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e358 ">View assets in the Asset Viewer</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e358 ">
                  <p style="margin-bottom:0;">Read on Asset</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e358 ">Convert assets to an enterprise order</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113955e358 ">
                  <p style="margin-bottom:0;">ESMAddAssetInEnterpriseOrder</p>
                </td>

              </tr>
            </tbody>
          </table>

Confirm that your admin has enabled the ESMAddAssetInEnterpriseOrder custom permission in your assigned permission set or profile. If you don't have this permission, the Change to Order action isn't available to you.

Identify the account and the assets you want to migrate, whether a single asset or multiple assets.

1. From the account's Asset Viewer, select the checkboxes next to the assets that you want to convert.
2. In the table header, select **Change to Order**.
3. Complete the dialog fields as described in the preceding steps.
4. Select **Save & Continue**.

If your selection is within your org’s configured threshold, Enterprise Sales Management adds the assets to the enterprise order immediately and opens the order record.

If your selection exceeds the threshold, Enterprise Sales Management processes the request in the background so you can keep working in Salesforce while the job finishes.

If you select an asset that’s already on the target order, Enterprise Sales Management skips the duplicate and doesn’t create a second line for it.