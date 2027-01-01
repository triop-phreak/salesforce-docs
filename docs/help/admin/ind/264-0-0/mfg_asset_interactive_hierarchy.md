---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 626b0ac35d3ec371227ac88d64393e2fd51e93790c02b359da8875a9fcdfe563
title: Set Up Asset Interactive Hierarchy in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_asset_interactive_hierarchy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_asset_interactive_hierarchy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e29b9057374ef39225fdfc16a384cc7a04d846ee7745bd10aef01cb43918e4b8
description: Asset Interactive Hierarchy shows the components of an asset in a tree-like view, so service agents and field technicians can see the asset structure, track relationships between assets, and replace or relocate components, on desktop or in the Salesforce Field Service mobile app.
products:
  - Manufacturing
release: "264"
---
# Set Up Asset Interactive Hierarchy in Manufacturing Cloud

Asset Interactive Hierarchy shows the components of an asset in a tree-like view, so service agents and field technicians can see the asset structure, track relationships between assets, and replace or relocate components, on desktop or in the Salesforce Field Service mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Manufacturing Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28567e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28567e72 ">To set up Asset Interactive Hierarchy:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28567e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28567e72 ">To enable Field Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28567e72 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

**Use case:** A service agent opens a packaging line asset and sees its conveyor, motors, and sensors as a hierarchy. When a technician replaces a faulty motor in the field, they update the hierarchy from the mobile app.

1. Turn on Field Service.
    
    See [Enable Field Service](https://help.salesforce.com/s/articleView?id=service.fs_enable.htm&type=5&language=en_US).
2. On desktop, add the Asset Interactive Hierarchy component to a tab on the Asset record page in Lightning App Builder. For mobile, add the hierarchy action to the asset page layout.
    
    See [Set up Asset Interactive Hierarchy](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_interactive_hierarchy_setup.htm&type=5&language=en_US).

#### See Also

- [Set Up Asset Service Lifecycle Management in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_st_set_up_asset_service_lifecycle_management.htm&type=5&language=en_US)
- [Asset Interactive Hierarchy](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_interactive_hierarchy_overview.htm&type=5&language=en_US)
- [Asset Interactive Hierarchy Views](https://help.salesforce.com/s/articleView?id=xcloud.aslm_asset_interactive_hierarchy_views.htm&type=5&language=en_US)