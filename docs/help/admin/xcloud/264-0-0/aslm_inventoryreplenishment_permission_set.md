---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d29f9093efc3006168de3261cc7f78ca5de4742ef1f78c9a99a8901d1399d1c8
title: Inventory Replenishment Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventoryreplenishment_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventoryreplenishment_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d7ac36062cdf0ecbe800ed43406cf6d698c6f51f0bc850a54d6ed8d69c1692a
description: Salesforce admins and inventory managers require permissions to build an automated replenishment process, create inventory replenishment policies, and manage product requests.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Inventory Replenishment Permissions

Salesforce admins and inventory managers require permissions to build an automated replenishment process, create inventory replenishment policies, and manage product requests.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Here are the permission sets that each persona requires to set up and use Inventory Replenishment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30297e73">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30297e76">What They Do</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d30297e79">Permissions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e73 ">Admin</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e76 ">Admins enable Inventory Replenishment, grant users access, and set up an
            automated inventory replenishment.</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e79 "><a name="aslm_inventoryreplenishment_permission_set__ul_ix2_wnp_mdc"><!-- --></a>
            <ul id="aslm_inventoryreplenishment_permission_set__ul_ix2_wnp_mdc">
              <li>Inventory Replenishment permission set</li>

              <li>Manage Flows system permission</li>

              <li>System Administrator system permission</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e73 ">Inventory Manager</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e76 ">Inventory managers create inventory replenishment policies, track product items,
            track applicable policies for product items, and manage product requests.</td>

          <td data-label="Permissions" class="slds-cell-wrap" style="vertical-align:top;" headers="d30297e79 ">Inventory Replenishment permission set</td>

        </tr>
      </tbody>
    </table>

If necessary, create permission sets to assign the required system permissions to users. See [Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US).