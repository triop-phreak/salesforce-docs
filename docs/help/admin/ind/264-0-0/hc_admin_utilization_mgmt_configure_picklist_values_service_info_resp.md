---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1dba364a29e21131fb1692a3ae2698a0b5c83cb33836f70c81b00d9bff8a290
title: Configure Picklist Values for Service Information Response Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3fc51a6ed6daa687a9ee1a4600469c810a9e80aac0ce4605096294107a4d220
description: Configure your own picklist values for the Focus Type, Response Subtype, and Urgency Indicator fields in the Service Information Response object. Focus Type specifies the type of data that the response focuses on such as Medication Request or Service Request. The Response Subtype specifies the subtype of service information response such as coverage information, claims, network, and more. The Urgency Indicator represents how urgent the content of the response is.
products:
  - Health
release: "264"
---
# Configure Picklist Values for Service Information Response Fields

Configure your own picklist values for the Focus Type, Response Subtype, and Urgency Indicator fields in the Service Information Response object. Focus Type specifies the type of data that the response focuses on such as Medication Request or Service Request. The Response Subtype specifies the subtype of service information response such as coverage information, claims, network, and more. The Urgency Indicator represents how urgent the content of the response is.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81474e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81474e68 ">To use Clinical Decision Support:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81474e68 ">Manage Clinical Decision Support </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81474e68 ">To create or change custom fields:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81474e68 ">Customize Application </td>

          </tr>
        </tbody>
      </table>

1. From Setup, go to Object Manager.
2. Find and select **Service Information Response**, then click **Fields & Relationships**.
3. Click **Focus Type**.
4. In the Focus Type Picklist Values related list, click **New**.
5. Add the picklist values for the focus type as per your business needs, following FHIR specifications. Add MedicationRequest if you’re processing clinical decision support requests related to medication and ServiceRequest for requests related to clinical services. Add Appointment to process requests for booking healthcare events, and Encounter to process related to encounters between a patient and a provider.
6. Click **Back to Service Information Response Fields**.
7. Click **Response Subtype**.
8. In the Response Subtype Picklist Values related list, click **New**.
9. Follow FHIR specifications to add the picklist values for the response subtype as per your business needs. For example, add Coverage Information to indicate that the response contains coverage details.
10. Click **Back to Service Information Response Fields**.
11. Click **Urgency Indicator**.
12. In the Urgency Indicator Picklist Values related list, click **New**.
13. Follow FHIR specifications to add the picklist values for the urgency indicator as per your business needs. For example, add warning to indicate that the response contains urgent or highly relevant information that should be considered, and info if the response contains relevant information that may be of interest.
14. Save your work.

#### See Also

- [_HL7 FHIR:_ CRD Card Types Value Set](https://build.fhir.org/ig/HL7/davinci-crd/ValueSet-cardType.html)
- [_HL7 FHIR:_ Resource Types](https://hl7.org/fhir/R4/valueset-resource-types.html)
- [_HL7 FHIR:_ CDS Hooks Indicator](https://build.fhir.org/codesystem-cdshooks-indicator.html)