---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a87210f45c221556babd2017b6459330b7a3866f509a2893c516c3e510f82e05
title: Root Product Child Item Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_root_product_child_item_upgrade.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_root_product_child_item_upgrade.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3669f990f3e95d6fa724d604fe12181dbe90ea30ef4f78f5a9651ec4c82e289a
description: This job creates a root product child item for each product for any missing root product child items.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Root Product Child Item Upgrade

This job creates a root product child item for each product for any missing root product child items.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370315e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d370315e38">
            <p style="margin-bottom:0;">All Releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <p style="margin-bottom:0;">
              <span class="apiname">RootProductChildItemBatchJob</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <p style="margin-bottom:0;">Do not run in a live production environment when
              orders are being taken.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <ul>
              <li>
                <p>When root product child item data has been inadvertently deleted,
                  to restore the data to fix records.</p>
              </li>

              <li>
                <p>If you find the root product child items are missing for
                  products.</p>
              </li>

              <li>
                <p>When you have installed Vlocity for the very first time.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="All Releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d370315e38 ">
            <p>The root product child item records enable you to
              specify cardinality parameters for a root product.</p>
            <p style="margin-bottom:0;">If the root product child item is missing for any
              products, this job helps ensure that this critical data is
              present.</p>
          </td>

        </tr>
      </tbody>
    </table>