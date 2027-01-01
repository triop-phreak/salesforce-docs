---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a961bf5e0c4ce24b03341a0f44265ca312f41cd9b0b721bad196974b3356859
title: Configure the Asset-to-Order Migration Threshold (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_configure_asset_to_order_migration_threshold.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_configure_asset_to_order_migration_threshold.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10fa274ec9e6d5de6871c000b8f679d970b77549d94a95eaa3d687644eecf4a8
description: As an admin, configure the threshold that determines whether Enterprise Sales Management processes an asset-to-order migration immediately or in the background.
products:
  - Communications
release: "264"
---
# Configure the Asset-to-Order Migration Threshold (Managed Package)

As an admin, configure the threshold that determines whether Enterprise Sales Management processes an asset-to-order migration immediately or in the background.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d106080e84">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e84 ">Configure Enterprise Sales Management settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d106080e84 ">
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Enterprise Sales Management uses a single configuration property to decide whether an asset migration request runs synchronously (immediately) or asynchronously (in the background). This property is shared with the existing asset-to-quote migration, and Salesforce is generalizing its name to reflect that it now applies to both quotes and orders.

 
| Property | Details |
| --- | --- |
| Name | syncAssetToOrderThreshold (under the Integration Procedure b2bExpress\_assetConfigData) |
| Data type | Number |
| Default value | 4 |
| Valid range | Any positive whole number |
| Fallback behavior | If the value is missing or invalid, Enterprise Sales Management treats the request as synchronous with a default threshold of 5 assets |

When a request includes exactly the threshold number of assets or fewer, Enterprise Sales Management processes it synchronously. When a request includes more assets than the threshold, Enterprise Sales Management processes it asynchronously as a background job.

1. From the App Launcher, open the **OmniStudio Integration Procedures** app.
2. Find b2bExpress\_assetConfigData. If it's locked or read-only (an active version), select **Edit** to create a new draft version.
3. In the procedure canvas, locate the **Set Values** step and find the sync threshold property **syncAssetToOrderThreshold**.
4. Enter the number of assets to use as the synchronous-processing threshold. The default is 4.
5. Save your changes, then activate the new version if needed.

Your change takes effect immediately for new migration submissions. Requests submitted before you changed the value continue to process using the threshold that was in effect at submission.