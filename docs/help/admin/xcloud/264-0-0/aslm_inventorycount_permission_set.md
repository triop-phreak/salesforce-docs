---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 33e1d2e12c32287e7765de1c837cbd31e0f02422a7d8e105c06e51636e238f45
title: Inventory Count Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorycount_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorycount_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b59c192345692a7d509b52e2ec44b8184aeba019d9943f64db931518b1353eb2
description: Salesforce admins, inventory managers, and inventory auditors require permissions to set up, manage, and perform inventory counts.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Count Permission Sets

Salesforce admins, inventory managers, and inventory auditors require permissions to set up, manage, and perform inventory counts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Review the permissions that each persona requires to set up and use Inventory Count.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22364e73">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22364e76">What They Do</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22364e79">Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e73 ">Salesforce Admin</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e76 ">Salesforce admins enable Inventory Count and grant permissions to users. They set
            up and configure the Salesforce Field Service mobile app.</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e79 "><a name="aslm_inventorycount_permission_set__ul_nlw_rd4_4dc"><!-- --></a>
            <ul id="aslm_inventorycount_permission_set__ul_nlw_rd4_4dc">
              <li>Inventory Count Manager permission set</li>

              <li>Access drag-and-drop content builder system permission</li>

              <li>Custom applications for Field Service mobile system permission</li>

              <li>Customize Application system permission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e73 ">Inventory Manager</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e76 ">Inventory managers create inventory count plans and add product items to the
            plans. They also monitor inventory count results.</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e79 ">Inventory Count Manager permission set</td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e73 ">Inventory Auditor</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e76 ">Inventory auditors capture inventory counts at designated locations and note
            comments.</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d22364e79 "><a name="aslm_inventorycount_permission_set__ul_e4b_vst_4dc"><!-- --></a>
            <ul id="aslm_inventorycount_permission_set__ul_e4b_vst_4dc">
              <li>Inventory Count User permission set</li>

              <li>Field Service Mobile system permission</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)

Note To delete serialized product count records (InventoryCntSerializedProdt), a user needs the Inventory Count User permission set. The Inventory Count Manager permission set doesn’t grant delete access to these records, and standard System Administrator access alone isn’t sufficient.

If necessary, create permission sets to assign the required system permissions to users. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).