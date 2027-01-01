---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 111e9e4816cadb4bf2cf859e1fec4c4ad0df87e392281e9570d79681e37bf30a
title: Set Up the Asset Coverage View in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_asset_coverage_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_asset_coverage_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11a10a8ea21f3ef91f4ad7db7c0ccf03a198c0c974db4900b730b0d0b78095a5
description: The Asset Coverage View gives service managers and agents a complete picture of an asset’s warranties, maintenance plans, and service contracts, and lets them pick the right entitlement when they create a work order, on desktop or in the Salesforce Field Service mobile app.
products:
  - Manufacturing
release: "264"
---
# Set Up the Asset Coverage View in Manufacturing Cloud

The Asset Coverage View gives service managers and agents a complete picture of an asset’s warranties, maintenance plans, and service contracts, and lets them pick the right entitlement when they create a work order, on desktop or in the Salesforce Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud and the FieldServiceEntitlementsView add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77390e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77390e72 ">To set up the Asset Coverage View:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77390e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

**Use case:** When a customer reports a failed pump, the service agent checks the Coverages tab, sees that the pump is still under its parts warranty but not its labor warranty, and selects that entitlement on the new work order.

1. Make sure that you have the FieldServiceEntitlementsView add-on license.
    
    See [Set up the Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements_setup.htm&type=5&language=en_US).
2. Add the Asset Coverage View component to the Coverages tab, or a custom tab, on the Asset record page in Lightning App Builder.
    
    See [Set up the Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements_setup.htm&type=5&language=en_US).
    
    See [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&type=5&language=en_US).
3. Add the coverage components to the Work Order and Case page layouts for desktop and mobile.
    
    See [Set up the Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements_setup.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_manage_entitlements.htm&type=5&language=en_US)
- [Manage Entitlements with the Asset Coverage View](https://help.salesforce.com/s/articleView?id=xcloud.fs_entitlements_use.htm&type=5&language=en_US)