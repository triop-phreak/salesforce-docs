---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9dac12513e25f4f129a47e4821560231425ea05c5e4feb74e6c9ac5476d01c87
title: Get to Know the Omnistudio Components Related to Coverage Requirement Discovery
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_cds_omnistudio_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_cds_omnistudio_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44f573f5c6e8e248b63e8dc0f0f9360761190f6af0a80c1f228d0860a83519be
description: When you receive a CRD request, Health Cloud uses pre-built Omnistudio components to process the request, verify the member and coverage information, and send a response. These components power a smooth and swift request management and response workflow.
products:
  - Health
release: "264"
---
# Get to Know the Omnistudio Components Related to Coverage Requirement Discovery

When you receive a CRD request, Health Cloud uses pre-built Omnistudio components to process the request, verify the member and coverage information, and send a response. These components power a smooth and swift request management and response workflow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Use the table to understand the pre-built Omnistudio integration procedures used in handling different types of CRD requests. Each integration procedure contains sub-integration procedures and data mappers that process CRD requests and sends responses.

  
| Integration procedure Name | Description | use case |
| --- | --- | --- |
| HlsClinicalDecisionSupportProcessAppointmentBook | Processes an Appointment Book clinical decision support request and sends a response. | Evaluates clinical appointment scheduling requests to ensure certain coverage conditions are met before booking the appointment or triggering further workflows. Validates appointment context and associated Service Requests such as CPT Codes and determines if prior authorization is needed. |
| HlsClinicalDecisionSupportProcessOrderEcho | Processes Order Select and Order Sign clinical decision support requests and sends responses. | Evaluates the coverage requirements of clinical products and services at two different stages of the ordering process - when a provider selects the order and before signing to finalize the order. |
| HlsClinicalDecisionSupportProcessOrderDispatch | Processes an Order Dispatch clinical decision request and sends a response. Also assigns a performer to an existing order for flexible, partial, or repeated fulfillment using FHIR Task. | Manages the fulfillment of clinical or service orders such as lab tests, medications, or referrals. Validates the order after provider approval, extracts and processes relevant FHIR resources, and dispatches it for fulfillment. |
| HlsClinicalDecisionSupportProcessPatientEncounter | Processes Enounter Start and Encounter Discharge clinical decision support requests and sends responses. | Evaluates clinical context at the beginning and end of a patient's healthcare encounter. Checks that the required information related to the patient, provider, and coverage is present before care begins. Also evaluates discharge readiness by checking documentation completeness and if post-discharge services are required. |

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_tip.png)

Tip The predefined Omnistudio components represent a default implementation and are ready to use. However, we recommend you customize these components per your organization's requirements. Cloning ensures that you don’t face any process disruptions when predefined components are updated during automatic upgrades.