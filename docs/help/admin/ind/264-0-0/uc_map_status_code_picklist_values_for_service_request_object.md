---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27d90b65abe3fbda7284dcfde0372f76e99e4bb1970ac218dc068d4e9abcb8fe
title: Map Status Code Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_map_status_code_picklist_values_for_service_request_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_map_status_code_picklist_values_for_service_request_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2d3c266a43be6c604881f290b4bf181aee5db9bea7d506dbff9f9bd9787150b8
description: Keep automation and system fields synchronized with the status values that users see by mapping the related Service Request fields.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Map Status Code Values

Keep automation and system fields synchronized with the status values that users see by mapping the related Service Request fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions with IT Service Management, IT Asset Management, or Employee Service with Unified Catalog.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d760e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d760e69 ">To map Service Request status code values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d760e69 ">IT Service Management Admin User</td>

          </tr>
        </tbody>
      </table>

Service Request uses two related status fields. The static **Status Code** field provides consistent values for automation and system behavior. The dynamic **Status** field contains the standard and custom values that users see. Mapping the fields keeps their values synchronized after manual and automated updates. See [Unified Catalog Process Types: Case, Incident, and Service Request](https://help.salesforce.com/s/articleView?id=ind.uc_core_services_case_incident_and_service_request.htm&release=264.0.0&type=5 "Case, Incident, and Service Request provide distinct process type objects for tracking and managing interactions in Unified Catalog. The appropriate process type depends on the requestor’s intent and the work required to resolve or fulfill the interaction.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_note.png)

Note

Map all values on the **Map Service Request Picklist Values** page. Complete mappings help system fields update correctly. For example, **Is Closed** updates only when a dynamic status is mapped to the static **Closed** status code.

1. From Setup, in the Quick Find box, enter Service Request Picklist Values Mapping, and then select **Service Request Picklist Values Mapping**.
2. On the **Map Service Request Picklist Values** page, review the mappings.
    
    The table lists static **Status Code** values and the corresponding dynamic **Status** values.
3. For each static **Status Code** value, select the corresponding dynamic **Status** value.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_tip.png)
    
    Tip The list includes all dynamic status values available on the Service Request object, including custom values that you added in Object Manager.
4. Save the mappings.

The mapped fields remain synchronized when a user or automation updates a Service Request status.