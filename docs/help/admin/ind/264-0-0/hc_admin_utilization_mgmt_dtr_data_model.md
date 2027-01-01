---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9606a6c8b56df03e7accb35cebca07a407b35516552c2d45cd579b5dc3c3ee3
title: Get to Know the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_dtr_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_dtr_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8793bf983809317f3e9d99910562f6010af19b243a6d7b3efede2a021d800bb7
description: Documentation Templates and Rules uses a FHIR-aligned data model to store records in Health Cloud. It also uses objects from the Coverage Requirement Discovery data model.
products:
  - Health
release: "264"
---
# Get to Know the Data Model

Documentation Templates and Rules uses a FHIR-aligned data model to store records in Health Cloud. It also uses objects from the Coverage Requirement Discovery data model.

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

Here's the set of objects used to store records related to Documentation Templates and Rules for Utilization Management.

 
| Object | Usage |
| --- | --- |
| Service Information Request | Represents the details of a service information request, such as the date and time when the request was submitted and the type of service requested. |
| Service Information Request Detail | Represents additional details about a service information request, such as the detail type and detail code (operation outcome code). |
| Service Information Response | Represents a response to a service information request. |
| Service Information Response Coverage | Represents the coverage details of a service information response. For example, if additional information or documentation is required for the coverage to be provided. |
| Service Information Response Coverage Detail | Represents additional coverage details about a service information response. |
| Service Information Response Suggestion | Represents suggestions in a service information response. For example, suggesting a change in medication dosage. |
| Service Information Response Action | Represents the actions to be performed as suggested by a service information response. |
| Service Information Response Resource URL | Represents the URLs of resources relevant to a service information response. |
| Service Information Response Override Option | Represents the possible reasons for overriding a service information response. |
| Service Information Request Operation | Represents the system operation performed for a service information request such as a session launch or a questionnaire package operation. |
| Service Information Request Operation Outcome | Represents the outcome of a service information request operation. |
| Service Information Related Questionnaire | Represents the questionnaire associated with a service information request or service information response coverage. |

#### See Also

- [_Salesforce Developer Guide_: Documentation Templates and Rules](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_documentation_templates_and_rules_data_model.htm)
- [_Salesforce Developer Guide_: Mapping FHIR v4.0 to Salesforce Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/map_fhir_overview.htm)