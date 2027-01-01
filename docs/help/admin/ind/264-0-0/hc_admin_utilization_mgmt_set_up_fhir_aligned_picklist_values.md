---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31a2ca74aeed46d391332a0c93d8d26ce4a54a5f19b6b0d1df15aec4caef1831
title: Set Up FHIR-Aligned Picklist Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_set_up_fhir_aligned_picklist_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_set_up_fhir_aligned_picklist_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d45153a497c82d95557cb9abd56d6cfc0b6d2b72093f5dc6523aecfce8f96187
description: Clinical Decision Support for Coverage Requirement Discovery processes member and coverage data in alignment with FHIR standards. Configure the picklist values for fields in the Service Information Request, Service Information Response, Service Information Response Coverage, and Service Information Response Resource URL following FHIR specifications.
products:
  - Health
release: "264"
---
# Set Up FHIR-Aligned Picklist Values

Clinical Decision Support for Coverage Requirement Discovery processes member and coverage data in alignment with FHIR standards. Configure the picklist values for fields in the Service Information Request, Service Information Response, Service Information Response Coverage, and Service Information Response Resource URL following FHIR specifications.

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
    </table>

It’s important that you set up FHIR-aligned picklist values to ensure data accuracy and interoperability. When you have a standardized, uniform data structure, it helps to reduce errors and ensures accurate clinical decisions. This results in cost-effective patient care and improved outcome.

- **[Configure Picklist Values for Service Information Request Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_req.htm&release=264.0.0&type=5)**  
    Configure the picklist values for the Service Type and Source Type fields in the Service Information Request object. Service Type represents the type of FHIR-specified service that’s requested in the incoming coverage requirement discovery request. Source Type specifies the type of system that captured the request.
- **[Configure Picklist Values for Service Information Response Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp.htm&release=264.0.0&type=5)**  
    Configure your own picklist values for the Focus Type, Response Subtype, and Urgency Indicator fields in the Service Information Response object. Focus Type specifies the type of data that the response focuses on such as Medication Request or Service Request. The Response Subtype specifies the subtype of service information response such as coverage information, claims, network, and more. The Urgency Indicator represents how urgent the content of the response is.
- **[Configure Picklist Values for Service Information Response Coverage Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_coverage.htm&release=264.0.0&type=5)**  
    Configure the picklist values for the Coverage Indicator, Preapproval Requirement Indicator, and Required Documentation Type fields in the Service Information Response Coverage object. Coverage Indicator specifies if the requested service is covered under the member’s insurance plan. Preapproval Requirement Indicator specifies if pre-authorization is required. Required Documentation Type specifies the type of additional documentation required for coverage to be provided.
- **[Configure Picklist Values for Service Information Response Resource URL Fields](https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_picklist_values_service_info_resp_resource_url.htm&release=264.0.0&type=5)**  
    Configure the picklist values for the Type field in the Service Information Response Resource URL object. The resource URL type indicates whether the URL is an absolute URL.