---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3253852960422b0033a7e76dd7d591f095cfced902269ca595b1882598288005
title: Create Relationship Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_create_relationship_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_create_relationship_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f8f65f20c1e54578d2aa68e3c9cf03f51c40cfd26545b0833cdbccacbe915e4
description: This upgrade job allows existing customers to update an existing order and it creates the required relationship records for Movement.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create Relationship Records

This upgrade job allows existing customers to update an existing order and it creates the required relationship records for Movement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186291e32">
            <p style="margin-bottom:0;">Applies To</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d186291e38">
            <p style="margin-bottom:0;">Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall
              '19&nbsp;release to&nbsp;Summer '19 release.</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">
            <p style="margin-bottom:0;">CreateItemRelationshipsBatchJob</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">
            <p style="margin-bottom:0;">Upgrade Jobs link on the CMT Administration tab.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">
            <p style="margin-bottom:0;">Low Risk</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">
            <p style="margin-bottom:0;">When upgrading to&nbsp;Summer '19&nbsp;or later releases.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e32 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Upgrades from&nbsp;Salesforce Industries Communications, Media, and Energy&nbsp;Fall '19&nbsp;release to&nbsp;Summer '19 release." class="slds-cell-wrap" style="vertical-align:top;" headers="d186291e38 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>