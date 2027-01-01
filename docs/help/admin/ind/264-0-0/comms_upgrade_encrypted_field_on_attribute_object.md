---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8936036a60233b31d0fe4108201fe5e01d40c3c57fceb622317c85a3eac7f20b
title: Upgrade Encrypted Field on Attribute Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_upgrade_encrypted_field_on_attribute_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_upgrade_encrypted_field_on_attribute_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82ba282a4f111f0da94246295c5b9092c1ff58cc8cc0a54a0f6d246ac245c403
description: This job updates the Encrypted field on Attribute records based on attribute assignment data.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Upgrade Encrypted Field on Attribute Object

This job updates the Encrypted field on Attribute records based on attribute assignment data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365518e32">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d365518e38">
            <p style="margin-bottom:0;">Upgrades from ​Salesforce
              Industries Communications, Media, and Energy
              Fall '18 release to Winter
              '19 release</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">
            <p style="margin-bottom:0;">
              <span class="apiname">UpdateEncryptAttributeJob</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration
              tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">
            <p style="margin-bottom:0;">Do not run in a live production environment. Not
              needed for a fresh Winter '19
              installation.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">
            <p style="margin-bottom:0;">When upgrading to Winter
              '19 or later releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Upgrades from ​Salesforce Industries Communications, Media, and Energy Fall '18 release to Winter '19 release" class="slds-cell-wrap" style="vertical-align:top;" headers="d365518e38 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>