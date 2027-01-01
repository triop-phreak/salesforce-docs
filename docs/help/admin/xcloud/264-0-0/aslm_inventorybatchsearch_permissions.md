---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7163eee8f027ada404a315f2e11ba85f73143c08b4e95bce665d38d0e5c0799
title: Permissions for Inventory Batch Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_inventorybatchsearch_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_inventorybatchsearch_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d2e54a7ba9c761c0c0a0a49efb0c83da57b4b43c1a37ffd8b44f771bac160d
description: Salesforce admins, inventory managers, partner users, and other users that manage inventory require permissions to set up and use Inventory Batch Search.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Permissions for Inventory Batch Search

Salesforce admins, inventory managers, partner users, and other users that manage inventory require permissions to set up and use Inventory Batch Search.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

Review the permission sets that each persona needs to set up and use Inventory Batch Search.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38150e70">Persona</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38150e73">What They Do</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d38150e76">Permission Set</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e70 ">Salesforce Admin</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e73 "><a name="aslm_inventorybatchsearch_permissions__ul_udx_j3w_tgc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_udx_j3w_tgc">
              <li dir="ltr">
                <p dir="ltr">Manage and extend the Product Inventory Batch Searchable Field and
                  other inventory objects as necessary.</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Use and extend the Update Product Inventory Batch Searchable Field
                  Values Data Processing Engine (DPE) definition as necessary.</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Run the DPE definition to update data in the searchable object, and
                  monitor DPE runs.</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Configure the searchable object for Inventory Batch Search.</p>
              </li>

              <li dir="ltr">
                <p dir="ltr">Configure the search criteria for Inventory Search.</p>
              </li>

            </ul>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e76 "><a name="aslm_inventorybatchsearch_permissions__ul_rx1_l1n_2cc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_rx1_l1n_2cc">
              <li>Inventory Search and Transfer</li>

              <li>Criteria-Based Search and Filter</li>

              <li>Data Pipelines Base User</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e70 ">Inventory Manager</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e73 "><a name="aslm_inventorybatchsearch_permissions__ul_u2j_jzm_2cc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_u2j_jzm_2cc">
              <li>Create inventory records.</li>

              <li>Search for products based on batch across inventory locations.</li>

            </ul>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e76 "><a name="aslm_inventorybatchsearch_permissions__ul_qjm_qvm_2cc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_qjm_qvm_2cc">
              <li>Inventory Search and Transfer</li>

              <li>Criteria-Based Search and Filter</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Persona" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e70 ">Partner User at a Dealer, Distributor, or other partner organization</td>

          <td data-label="What They Do" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e73 "><a name="aslm_inventorybatchsearch_permissions__ul_mcx_h1n_2cc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_mcx_h1n_2cc">
              <li>Search for products based on batch across inventory locations.</li>

            </ul>
          </td>

          <td data-label="Permission Set" class="slds-cell-wrap" style="vertical-align:top;" headers="d38150e76 "><a name="aslm_inventorybatchsearch_permissions__ul_rjm_qvm_2cc"><!-- --></a>
            <ul id="aslm_inventorybatchsearch_permissions__ul_rjm_qvm_2cc">
              <li>Inventory Search for Experience Cloud</li>

              <li>Criteria-Based Search and Filter for Experience Cloud</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>