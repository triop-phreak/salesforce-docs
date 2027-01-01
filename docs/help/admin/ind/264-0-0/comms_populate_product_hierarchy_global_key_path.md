---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7d7ebbd470ea8a8c9f5bb4e808597acefaa7e53ab83fabfbfe9fb15a30dea20
title: Populate Product Hierarchy Global Key Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_populate_product_hierarchy_global_key_path.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_populate_product_hierarchy_global_key_path.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38eb1eee6089205b50bad07724dfb2417a7b1c9faea1b1d0e7955baab51093b9
description: This job populates the product hierarchy global key path from the product hierarchy path for Promotion Item and Override Definition objects.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Populate Product Hierarchy Global Key Path

This job populates the product hierarchy global key path from the product hierarchy path for Promotion Item and Override Definition objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114379e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d114379e38">
            <p style="margin-bottom:0;">Upgrades from ​Salesforce Industries
              Communications, Media, and Energy
              Fall '18 release to later releases.</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e38 ">
            <p style="margin-bottom:0;">
              <span class="apiname">PopulateProductHierarchyGlobalKeyPathBatchJob</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e38 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e32 ">
            <p style="margin-bottom:0;">Risks of Running this
              Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e38 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e32 ">
            <p style="margin-bottom:0;">When Not to Run this
              Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e38 ">
            <p style="margin-bottom:0;">Do not run in a live production environment. Not needed for a fresh
              installation.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e32 ">
            <p style="margin-bottom:0;">When to Run this Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to later releases." class="slds-cell-wrap" style="vertical-align:top;" headers="d114379e38 ">
            <p style="margin-bottom:0;">When upgrading to Winter '19 or later
              releases.</p>
          </td>

        </tr>
      </tbody>
    </table>