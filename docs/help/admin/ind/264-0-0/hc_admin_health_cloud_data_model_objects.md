---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c455c875c7739b42ae40abcb7c3148729bee379bb39cef43cb82003911f3cb8
title: Data Model Objects for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_health_cloud_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_health_cloud_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e29ccb8a97e43d054076223232d19bf8b46d1f42df00ecde90505e5a2f0a01fa
description: The standard Healthcare Data Model Objects in Data 360 can be used to unify health data from multiple sources, enabling a comprehensive 360-degree view of healthcare information and facilitating the calculation of insights and derivation of scores.
products:
  - Health
release: "264"
---
# Data Model Objects for Health Cloud

The standard Healthcare Data Model Objects in Data 360 can be used to unify health data from multiple sources, enabling a comprehensive 360-degree view of healthcare information and facilitating the calculation of insights and derivation of scores.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              and Data 360</p>
          </td>

        </tr>
      </tbody>
    </table>

These Healthcare Data Model Objects are available on the Data Model tab in Data 360.

Clinical and administrative data model objects:

- Activity Timing
- Allergy Intolerance
- Care Barrier
- Care Barrier Determinant
- Care Barrier Type
- Care Benefit Verify Request
- Care Determinant
- Care Diagnosis
- Care Metric Target
- Care Observation
- Care Observation Component
- Care Observation Identifier
- Care Plan Identifier
- Care Program Detail
- Care Performer
- Care Preauth
- Care Preauth Items
- Care Program
- Care Program Campaign
- Care Program Eligibility Rule
- Care Program Enrollee
- Care Program Enrollee Product
- Care Program Enrollment Card
- Care Program Goal
- Care Program Healthcare Provider
- Care Program Identifier
- Care Program Product
- Care Program Provider
- Care Program Provider Product
- Care Program Enrollee Status Period
- Care Program Site
- Care Program Status Period
- Care Program Team Member
- Care Program Team Member Role Period
- Care Provider Facility Specialty
- Care Registered Device
- Care Request Diagnosis Identifier
- Care Request Drug
- Care Request Extension
- Care Request Identifier
- Care Request Item
- Care Request Reviewer
- Clinical Service Request Identifier
- Care Request
- Clinical Alert
- Clinical Encounter
- Clinical Encounter Diagnosis
- Clinical Encounter Facility
- Clinical Encounter Identifier
- Clinical Encounter Provider
- Clinical Encounter Reason
- Clinical Encounter Service Request
- Clinical Service Request
- Clinical Service Request Detail
- Code Set
- Code Set Bundle
- Coverage Benefit
- Coverage Benefit Item
- Coverage Benefit Item Limit
- Diagnostic Summary
- Diagnostic Summary Identifier
- Enrollment Eligibility Criteria
- Healthcare Diagnosis
- Healthcare Facility Identifier
- Healthcare Procedure
- Health Condition
- Health Condition Detail
- Health Score
- Healthcare Facility
- Healthcare Practitioner Facility
- Healthcare Practitioner Facility Identifier
- Healthcare Provider
- Identifier
- Medication
- Medication Dispense
- Medication Identifier
- Medication Reconciliation
- Medication Reconciliation Statement Recommendations
- Medication Request
- Medication Statement
- Medication Statement Detail
- Medication Reconciliation Recommendation
- Member Plan
- Patient Immunization Identifier
- Patient Medication Statement Identifier
- Patient Registered Device Identifier
- Patient Health Condition Detail
- Patient Health Reaction
- Patient Immunization
- Patient Medical Procedure
- Patient Medical Procedure Detail
- Patient Medical Procedure Identifier
- Patient Medication Dosage
- Person Language
- Person Name
- Plan Benefit
- Plan Benefit Item
- Purchaser Plan
- Purchaser Plan Associations
- Score Category
- Score Range Classification
- Service Appointment

Provider data model objects:

- Care Specialty
- Content Document
- Party Board Certification
- Party Business License
- Person Education
- Person Language
- Person Name
- Healthcare Facility
- Healthcare Payer Network
- Healthcare Practitioner Facility
- Healthcare Provider
- Healthcare Provider Facility Specialty
- Healthcare Provider NPI
- Healthcare Provider Service
- Healthcare Provider Taxonomy
- Healthcare Service
- Healthcare Taxonomy

Claims data model objects:

- Claim
- Claim Coverage
- Claim Item
- Claim Item Participant
- Claim Participant
- Claim Payment
- Claim Payment Detail
- Claim Supporting Information
- Claim Diagnosis

Disease Surveillance data model objects:

- Health Condition Definition
- Specimen

Partcipant Enrollment data model objects:

- Care Program
- Care Program Campaign
- Care Program Eligibility Rule
- Care Program Enrollee
- Care Program Enrollee Product
- Care Program Enrollment Card
- Care Program Goal
- Care Program Product
- Care Program Provider
- Care Program Team Member

Utilization Management data model objects:

- Care Diagnosis
- Care Request
- Care Request Drug
- Care Request Extension
- Care Request Item
- Care Request Reviewer

Care Management data model objects:

- Task
- Care Gap
- Action Plan
- Action Plan Item
- Clinical Measure
- Health Risk Evaluation Outcome
- Health Risk Evaluation
- Health Risk Evaluation Detail

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&type=5&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.