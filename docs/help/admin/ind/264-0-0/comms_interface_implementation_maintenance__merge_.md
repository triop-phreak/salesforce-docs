---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bff01a1521e8c53d57d6c502c01e501a864de607548e8f7066c07ca35e3dc07f
title: Interface Implementation Maintenance (Merge)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_interface_implementation_maintenance__merge_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_interface_implementation_maintenance__merge_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee3b92c3a3189886be1dbcb03c29761b4cebda963b0d5f43a23f72a03c275153
description: This job merges existing interfaces and implementations with the default Vlocity interfaces and interface implementations.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Interface Implementation Maintenance (Merge)

This job merges existing interfaces and implementations with the default Vlocity interfaces and interface implementations.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note If you are using Industries Order Management (OM), you must update the OdinAPIHandler interface implementation to XOMOMStandardOdinAPIHandler. For more information, see [Correct the OdinAPIHandler interface implementation](https://help.salesforce.com/s/articleView?id=ind.comms_t_correct_the_odinapihandler_interface_implementation_242891.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140277e42">
            <p style="margin-bottom:0;">Applies to</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140277e48">
            <p style="margin-bottom:0;">All releases</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p style="margin-bottom:0;"><span class="apiname">mergeInterfaceImplementation</span> in
              <span class="apiname">TelcoPostInstall</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">Where to Run this Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p style="margin-bottom:0;">CMT Administration tab</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p style="margin-bottom:0;">None</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p style="margin-bottom:0;">N/A</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p>Run the Interface Implementation Maintenance (Merge) job to:</p>
            <ul>
              <li>
                <p>Import the latest Vlocity interfaces or implementations.</p>
              </li>

              <li>
                <p>Retain existing interfaces and ensure they remain unchanged.</p>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e42 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="All releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d140277e48 ">
            <p style="margin-bottom:0;">The Interface Implementation Maintenance (Merge) job adds any missing interfaces or
              implementations. For more information, see
              Interfaces,
              Implementations, and ServicesInterfaces, Implementations, and
              Services.</p>
          </td>

        </tr>
      </tbody>
    </table>