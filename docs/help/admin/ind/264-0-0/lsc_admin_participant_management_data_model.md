---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea7bd535c79940df92e156ab4b2118fdb0419c55e1da6d5398571a0dd91f8ab3
title: Participant Management Data Model and Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_participant_management_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d7dbfb31e66e220adfd04fa8ef4ee09e6efdb4e3eb5351966502a6b5ff6f7da7
description: Participant Management uses a data model that’s FHIR R4 and USCDI-aligned to store its data and make it interoperable.
products:
  - Life Sciences
release: "264"
---
# Participant Management Data Model and Permissions

Participant Management uses a data model that’s FHIR R4 and USCDI-aligned to store its data and make it interoperable.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud and the Participant Enrollment Add-On license</td></tr></tbody></table>

## Participant Management

Here’s the summary of objects used in Participant Management. Use these objects to set up features that assist users in the recruitment and enrollment processes.

 
| Object | Purpose |
| --- | --- |
| Research Study | Represents the details of a research study that include its design, execution, and oversight. |
| Care Program | Represents the extended or additional details of a research study. |
| Care Program Eligibility Rule | Represents a rule defining the inclusion and exclusion criteria for a research study or care program. This entity creates an association between Care Program and an Enrollment Eligibility Criteria. |
| Care Program Enrollee | Represents a participant enrolled in a care program. |
| Enrollment Eligibility Criteria  | Represents criteria that define patient enrollment eligibility for one or more care programs. |
| Care Program Status Period | Represents the historical changes to the status of a care program. |
| Care Program Site | Represents the location details of the care program site. |
| Research Study Candidate | Represents the details of the associated account and the status of the research participant or candidate. |
| Care Program Detail | Represents the detail records related to the care program. |
| Research Study Candidate Status Period | Represents the duration of time that a research participant or candidate is assigned a particular status. |
| Research Study Relation | Represents the different related research studies. For example, a cardiac drug research study can be a part of a larger study encompassing cardiac diseases and diabetic diseases. |
| Research Study Searchable Field | Represents a common dataset that includes multiple fields and values from multiple objects, and is used as the basis for searches related to research studies. |
| Research Study Protocol Information | Represents details of the research study protocol document. |
| Data Use Purpose | Represents the reason for contacting a prospect or customer, such as for consent verification. |
| Authorization Form Data Use | Represents the data use consented to in an authorization form. |
| Authorization Form | Represents the specific version and effective dates of a form that is associated with consent, such as consent forms. |
| Authorization Form Text | Represents an authorization form’s text and language settings. |
| Content Document | Represents a document that has been uploaded to a library in Salesforce CRM Content or Salesforce Files. |
| Content Document Version | Represents a specific version of a document in Salesforce CRM Content or Salesforce Files. |
| Info Authorization Request | Tracks a request for authorization on a Data Use Purpose. |
| Info Authorization Request Form | Tracks the individual Authorization Form Texts that belong to an Authorization Request. |
| Authorization Form Consent | Represents the date and way in which a user consented to an authorization form. |
| Digital Verification | Stores information about the verification of a related record. |
| Care Program Team Member Role Period | Represents the historical changes to the role of a care program team member. |
| Care Program Enrollee Status Period | Represents the historical changes to the status or the stage of a care program enrollee. |
| Care Program Enrollment Evaluation Result | Represents the result of an evaluation done to assess the eligibility of a participant enrolling for a research study or care program. |
| Diagnostic Summary | Represents the findings, interpretations, and summaries of tests performed on participants. |

In addition to these objects, Participant Management also uses the objects in the Discovery Framework data model to support Assessments and recommendations.

## Randomization

Here’s the set of objects to use to define randomization.

 
| Object | Purpose |
| --- | --- |
| Research Study Randomization | Represents the randomization algorithm configuration defined for a research study. |
| Research Study Randomization Block | Represents the details of a block that’s generated through the parameters specified in the research study randomization. |
| Research Study Randomization Block Slot | Represents the individual randomization block items that correspond to a research study randomization block. |
| Research Study Randomization Criteria | Represents the criteria definition for grouping the participants or candidates that participate in the research study. |
| Research Study Comparison Group | Represents the details of a research study comparison group. |
| Research Study Comparison Group Candidate | Represents the junction between a research study control group and a research study participant or candidate. |

## Permissions

Users need these permissions and permission sets to use Participant Management.

  
| Permission | Type | Purpose |
| --- | --- | --- |
| Clinical Trial Manager | Permission Set License | Users can design and run clinical trials. |
| Clinical Trial Coordinator | Permission Set License | Users can involve in daily activities to coordinate tasks of clinical trials. |
| Clinical Trial Participant | Permission Set License | Users can view and register for research studies as external users on the Experience Cloud site. |
| Clinical Trial Guest | Permission Set License | Users can view and register for research studies as guest users on the Experience Cloud site. |
| Clinical Trial Site Coordinator in Experience Cloud | Permission Set License | Users, such as doctors or nurses, who are Experience Cloud site external users can coordinate tasks on clinical trial sites. |
| Clinical Trial Manager | Permission Set | Users can design, manage, and run clinical trials. |
| Clinical Trial Coordinator | Permission Set | Users can coordinate tasks of clinical trials. |
| Clinical Trial Participant | Permission Set | Users can view and register for research studies on the Experience Cloud site as external users. |
| Clinical Trial Guest | Permission Set | Users can view and register for research studies on the Experience Cloud site as guest users. |
| Clinical Trial Site Coordinator in Experience Cloud | Permission Set | Users can coordinate tasks on clinical trials as Experience Cloud site external users. |

#### See Also

- [Assign Permission Sets for Participant Management Users](https://help.salesforce.com/s/articleView?id=ind.lsc_admin_participant_management_assign_permissions.htm&release=264.0.0&type=5 "Participant Management offers five permission sets: Clinical Trial Manager, Clinical Trial Coordinator, Clinical Trial Participant, Clinical Trial Guest, and Clinical Trial Site Coordinator in Experience Cloud. Assign the necessary permission sets to users according to their roles.")
- [_Salesforce Help_: Participant Management Objects and Fields](https://developer.salesforce.com/docs/atlas.en-us.life_sciences_dev_guide.meta/life_sciences_dev_guide/lsc_participant_management_data_model.htm)