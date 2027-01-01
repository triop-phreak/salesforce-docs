---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69fe2d06db5d4253ae47360577995b841993365d4c69912c05e7912caffc3771
title: The Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_disease_surveillance_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_disease_surveillance_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26e10fef4152028ac3a0918ec7a66fba655d4e544e508f11586b2802c099e27d
description: Use the Disease Surveillance data model to track disease data and public health activities. Capture patient-related information such as specimens, medication, demographics, disability status, and disease-related information such as disease definition, investigation, and outbreaks.
products:
  - Health
release: "264"
---
# The Data Model

Use the Disease Surveillance data model to track disease data and public health activities. Capture patient-related information such as specimens, medication, demographics, disability status, and disease-related information such as disease definition, investigation, and outbreaks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions with Health Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Define diseases using these objects:

 
| Object | purpose |
| --- | --- |
| Disease Definition | Represents a disease definition that public health organizations regularly monitor to identify and prevent outbreaks. |
| Disease Definition Criteria | Represents disease definition criteria, such as clinical, laboratory, and epidemiologic linkage used to diagnose diseases. |
| Disease Definition Condition | Represents a condition for disease definition criteria. |

Track disease surveillance activities and events using these objects:

 
| Object | Purpose |
| --- | --- |
| Contact Encounter | Represents a period of time during which two or more people were in close proximity to each other. |
| Contact Encounter Participant | Represents a person who was present during a contact encounter. |
| Disease Investigation | Represents an investigation of a disease. |
| Disease Investigation Case | Represents a junction between a disease investigation and a case. |
| Disease Outbreak | Represents a disease outbreak monitored by the public health organization. |
| Visit | Track information related to a field rep’s visit to any facility medical or non medical to conduct inspection. |

Record patient data using these objects:

 
| Object | Purpose |
| --- | --- |
| Clinical Service Request | Represents requests for a procedure or diagnostic service that needs to be planned, proposed, or performed as part of the patient’s healthcare. |
| Clinical Service Request Detail | Associates records from different objects to a clinical service request record to add more information to it. |
| Contact Profile | Represents information about an individual, such as their ethnicity, citizenship, birthplace, and race. |
| Health Condition | Represents a problem definition for a patient indicating the disease of a patient |
| Medication Administration | Represents an instance of medication administered to a patient. |
| Medication Administration Detail | Represents the details of an instance of medication administered to a patient like performer of medication administration |
| Problem Definition | Represents a problem definition. |
| Problem Definition Relationship | Represents the junction between parent problem definitions and related problem definitions. |
| Specimen | Represents a human or non-human sample used for laboratory testing or analysis |

#### See Also

- [_Health Cloud Developer Guide:_ Disease Surveillance](https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/hc_disease_surveillance_data_model.htm)