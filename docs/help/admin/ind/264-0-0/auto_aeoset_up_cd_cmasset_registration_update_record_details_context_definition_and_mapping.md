---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1fefbc1decd16fb965f84a43bf4edd754f713975004aed88233e4344f9e5bdba
title: Asset Registration Update Record Details Context Definition and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f544b92c565cc6f5cdd9c327cbcf9fcf12d773fc8b0936aa94b926615840e079
description: Use the Asset Registration Update Record Details context definition and its related mapping to get a head start when you are designing orchestrations for continuous lifecycle management of vehicles and assets after registration. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a customer completing a milestone, or a dealer updating the warranties and entitlements for a vehicle. The context definition is related to the predefined flow-based actionable event orchestration that updates records based on an asset registration event shared by the external telematics system.
products:
  - Automotive
release: "264"
---
# Asset Registration Update Record Details Context Definition and Mapping

Use the Asset Registration Update Record Details context definition and its related mapping to get a head start when you are designing orchestrations for continuous lifecycle management of vehicles and assets after registration. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a customer completing a milestone, or a dealer updating the warranties and entitlements for a vehicle. The context definition is related to the predefined flow-based actionable event orchestration that updates records based on an asset registration event shared by the external telematics system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here’s a typical request payload.

`{   "sourceSystemIdentifier": "V003003",   "type": "updateEvent1",   "eventData": {     "Asset": [       {         "UniqueIdentifier": "02ixx0000004HKwAAM",         "businessObjectType": "Asset",         "Entitlement": [           {             "id": "550xx0000004F6MAAU",             "businessObjectType": "Entitlement",             "EntitlementName": "ABC",             "entitlementStartDate": "2025-01-10",             "entitlementAccId": "550xx0000004EzuAAE"           },           {             "id": "550xx0000004Ea6AAE",             "businessObjectType": "Entitlement",             "EntitlementName": "ABC",             "entitlementStartDate": "2025-01-10",             "entitlementAccId": "550xx0000004EzuAAE"           }         ],         "AssetWarranty": [           {             "id": "4xoSG0000002d0TYAQ",             "businessObjectType": "AssetWarranty",             "WarrantyEndDate": "2025-01-15"           }         ],         "AssetMilestone": [           {             "id": "9a1xx0000000001AAA",             "businessObjectType": "AssetMilestone",             "MilestoneName": "ABC"           }         ]       }     ]   } }`

The admin uses the Asset Registration Update Record Details context definition. Review the node structure of the context definition that corresponds to the event data attributes in the request payload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136164e72">Node Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136164e75">Node Level</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d136164e78">Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e72 ">Asset</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e75 ">Parent Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e78 "><a name="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_m2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_m2y_vrb_h2c">
              <li>UniqueIdentifier</li>

              <li>Description</li>

              <li>Name</li>

              <li>AccountId</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e72 ">AssetWarranty</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e75 ">Child Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e78 "><a name="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_jvp_hhg_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_jvp_hhg_h2c">
              <li>ParentReference</li>

              <li>WarrantyStartDate</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e72 ">AssetMilestone</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e75 ">Child Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e78 "><a name="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_lp2_nhg_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_lp2_nhg_h2c">
              <li>ParentReference</li>

              <li>MilestoneName</li>

              <li>MilestoneStage</li>

              <li>MilestoneDate</li>

              <li>MilestoneUsageType</li>

              <li>MilestoneType</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e72 ">Entitlement</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e75 ">Child Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d136164e78 "><a name="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_jj2_qhg_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmasset_registration_update_record_details_context_definition_and_mapping__ul_jj2_qhg_h2c">
              <li>ParentReference</li>

              <li>EntitlementType</li>

              <li>EntitlementName</li>

              <li>EntitlementId</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The admin can specify which attributes are used as input and which attributes are used as output in the execution procedure. For example, the Unique Identifier is an input value used to identify the Asset ID.

If the admin wants to extend this definition for an orchestration that also updates the warranty description, they can clone this definition, add an attribute to represent the WarrantyDescription field, and use the definition in the procedure.