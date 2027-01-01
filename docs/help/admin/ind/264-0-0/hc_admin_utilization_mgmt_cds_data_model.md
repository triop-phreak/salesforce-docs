---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 428d3bef7a1467349fbca2a197f07bb20775b10f3be8db387d7206536ffc687b
title: Get to Know the Coverage Requirement Discovery Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_cds_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_cds_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6596b7e45f408431220b0fac7e4f285ba11fceee5f5726e3d1b237a3fb809de7
description: Coverage Requirement Discovery for Utilization Management uses a FHIR aligned-data model to store records in Health Cloud.
products:
  - Health
release: "264"
---
# Get to Know the Coverage Requirement Discovery Data Model

Coverage Requirement Discovery for Utilization Management uses a FHIR aligned-data model to store records in Health Cloud.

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

Here’s the set of objects used to represent coverage requirement discovery (CRD) requests and responses.

 
| Object | Usage |
| --- | --- |
| Service Information Request | Represents details of a CRD request, such as the date and time when the request was submitted and the type of service requested. |
| Service Information Request Detail | Represents additional details about a CRD request, such as the detail type and detail code (operation outcome code). |
| Service Information Response | Represents a response to a CRD request. |
| Service Information Response Coverage | Represents coverage details about a CRD response. For example, if additional information or documentation is required for the coverage to be provided. |
| Service Information Response Coverage Detail | Represents additional coverage details about a CRD response. |
| Service Information Response Suggestion | Represents suggestions in a CRD response. For example, suggesting a change in medication dosage. |
| Service Information Response Action | Represents the actions to be performed as suggested by a CRD response. |
| Service Information Response Resource URL | Represents the URLs of resources relevant to a CRD response. |
| Service Information Response Override Option | Represents the possible reasons for overriding a CRD response. |
| Service Information Related Questionnaire | Represents the questionnaire associated with a CRD request or CRD coverage response (Service Information Response Coverage). |

#### See Also

- [_Salesforce Developer Guide_: Coverage Requirement Discovery](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_coverage_requirement_discovery_data_model_intro.htm)
- [_Salesforce Developer Guide_: Mapping FHIR v4.0 to Salesforce Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_overview.htm)