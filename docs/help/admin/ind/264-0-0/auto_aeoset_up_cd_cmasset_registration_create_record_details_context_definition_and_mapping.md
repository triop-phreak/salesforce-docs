---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b13dcc4939592f7f34c4fbb71686ff1830e514de70e7a58b095424752c007734
title: Asset Registration Create Record Details Context Definition and Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeoset_up_cd_cmasset_registration_create_record_details_context_definition_and_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeoset_up_cd_cmasset_registration_create_record_details_context_definition_and_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c335b46c6522ccc34c473d2f2c3fe7bba391a5785bea8b55da9a3aa78b69395
description: Use the Asset Registration Create Record Details context definition and its related mapping to get a head start when you are designing orchestrations for quick onboarding of vehicles and assets. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a customer using the vehicle for the first time, or a dealer registering a vehicle to create warranties, entitlements, and milestones. The context definition is related to the predefined flow-based actionable event orchestration that creates records based on an asset registration event shared by the external telematics system.
products:
  - Automotive
release: "264"
---
# Asset Registration Create Record Details Context Definition and Mapping

Use the Asset Registration Create Record Details context definition and its related mapping to get a head start when you are designing orchestrations for quick onboarding of vehicles and assets. The node structure of the context definition corresponds to the event data attributes in a typical request payload for events such as a customer using the vehicle for the first time, or a dealer registering a vehicle to create warranties, entitlements, and milestones. The context definition is related to the predefined flow-based actionable event orchestration that creates records based on an asset registration event shared by the external telematics system.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Here’s a typical request payload.

`{   "sourceSystemIdentifier": "V003003",   "type": "Create Asset Registration Records",   "eventData": {     "Asset": [       {         "UniqueIdentifier": "02ixx0000004HKwAAM",         "WarrantyStartDate": "2025-12-17",         "MilestoneName": "Milestone-ABC",         "MilestoneStage": "Active",         "MilestoneDate": "2025-10-10",         "MilestoneUsageType": "Automotive",         "MilestoneType": "Order Received",         "EntitlementName": "Entitlement-ABC"       }     ]   } }`

The admin uses the Asset Registration Create Record Details context definition. Review the node structure of the context definition that corresponds to the event data attributes in the request payload.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77955e72">Node Name</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77955e75">Node Level</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d77955e78">Attributes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Node Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d77955e72 ">Asset</td>

          <td data-label="Node Level" class="slds-cell-wrap" style="vertical-align:top;" headers="d77955e75 ">Parent Node</td>

          <td data-label="Attributes" class="slds-cell-wrap" style="vertical-align:top;" headers="d77955e78 "><a name="auto_aeoset_up_cd_cmasset_registration_create_record_details_context_definition_and_mapping__ul_m2y_vrb_h2c"><!-- --></a>
            <ul id="auto_aeoset_up_cd_cmasset_registration_create_record_details_context_definition_and_mapping__ul_m2y_vrb_h2c">
              <li>UniqueIdentifier</li>

              <li>WarrantyStartDate</li>

              <li>MilestoneName</li>

              <li>MilestoneStage</li>

              <li>MilestoneDate</li>

              <li>MilestoneUsageType</li>

              <li>MilestoneType</li>

              <li>EntitlementName</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

The admin can specify which attributes are used as input and which attributes are used as output in the execution procedure. For example, the Unique Identifier is an input value used to identify the Asset ID.

If the admin wants to extend this definition for an orchestration that also creates a work order record, they can clone this definition, add attributes to represent the key fields of a work order, and use the definition in the procedure.