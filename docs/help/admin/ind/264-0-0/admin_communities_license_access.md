---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8dc03bfb08f6cba518b6fbfe66086a6eb994741aa3f3ade43170ea7e7babe9a0
title: Which Objects Are Available for Experience Cloud Users in Health Cloud?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_communities_license_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_communities_license_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 76650fe68cee4f901ebf96163433d0f908830709eb6d2d67071a07fd880b6a19
description: An Experience Cloud license determines the baseline feature access available to Experience Cloud users in Health Cloud. Each Experience Cloud license makes create, read, edit, or delete permissions available to Experience Cloud site users for specific data objects.
products:
  - Health
release: "264"
---
# Which Objects Are Available for Experience Cloud Users in Health Cloud?

An Experience Cloud license determines the baseline feature access available to Experience Cloud users in Health Cloud. Each Experience Cloud license makes create, read, edit, or delete permissions available to Experience Cloud site users for specific data objects.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

This page lists the object access you can grant to Experience Cloud users in Health Cloud under each of these licenses: Customer Community for Health Cloud, Customer Community Plus for Health Cloud, and External Apps for Health Cloud (provisioned as Partner Community).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note Each license has a "login" version that provides identical access levels. If you experience any difficulties with a login license, contact your Salesforce representative.

Assign user permissions for these objects through a profile, permission set, or both. As a best practice, always clone the standard profile associated with a community license, and change object permissions as needed. If you want to limit the number of cloned profiles, use permission sets to assign object permissions.

   
|   | Customer Community for Health Cloud | Customer Community Plus for Health Cloud | External Apps for Health Cloud (provisioned as Partner Community) |
| --- | --- | --- | --- |
| Account | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Accreditation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ActivityTiming | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Address | Read | Read | Read |
| AllergyIntolerance | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ApplicationCase | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| AppointmentReason | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| AppointmentTopicTimeSlot | Read | Read | Read |
| ApptReasonEngmtChannelType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| AssessmentEnvelope | Read | Read | Read |
| AssessmentEnvelopeItem | Read | Read | Read |
| Asset | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| AuthorNote | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Award | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| BoardCertification | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| BundledCareFeeAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| BusinessLicense | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CapitationCareFeeAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareBarrier | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareBarrierDeterminant | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareBarrierType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareBenefitVerifyRequest | Read | Read | Read |
| CareDeterminant | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareDeterminantType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareDiagnosis | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareEpisode | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareEpisodeDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareFeeScheduleItem | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareInterventionType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareMetricTarget | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareObservation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareObservationComponent | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePerformer | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePlanActivity | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePlanActivityDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePlanDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePlanTemplate | Read | Read | Read |
| CarePlanTemplateProblem | Read | Read | Read |
| CarePractnFacilityAppt | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePreauth | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CarePreauthItem | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareProcessingError | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareProgram | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareProviderAdverseAction | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareProviderFacilitySpecialty | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareProviderSearchableField | Read | Read | Read |
| CareRegisteredDevice | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareRequest | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareRequestDrug | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareRequestExtension | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareRequestItem | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareRequestReviewer | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareServiceVisit | Read | Read | Read |
| CareServiceVisitPlan | Read | Read | Read |
| CareSpecialty | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareSpecialtyTaxonomy | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CareTaxonomy | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Case | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CategorizedCareFeeAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalAlert | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalDetectedIssue | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalDetectedIssueDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounter | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterDiagnosis | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterFacility | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterIdentifier | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterProvider | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterReason | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalEncounterSvcRequest | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalServiceRequest | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ClinicalServiceRequestDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CodeSet | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CodeSetBundle | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Contact | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ContactPointAddress | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ContactPointEmail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ContactPointPhone | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Contract | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ContractPaymentAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CoverageBenefit | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CoverageBenefitItem | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| CoverageBenefitItemLimit | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| DiagnosticSummary | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| DiagnosticSummaryDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| EngagementChannelType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| FeeScheduleDefinition | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| GoalAssignment | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| GoalAssignmentDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| GoalDefinition | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthCondition | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthConditionDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareFacility | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareFacilityNetwork | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcarePayerNetwork | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcarePractitionerFacility | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareProvider | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareProviderNpi | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareProviderSpecialty | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| HealthcareProviderTaxonomy | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Identifier | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| IndividualApplication | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| InsurancePolicy | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| Location | Read | Read | Read |
| Medication | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationDispense | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationReconciliation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicinalIngredient | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedReconRecommendation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedReconStmtRecommendation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationTherapyReview | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationTherapyStmtReview | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedTherapyStmtReviewIssue | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationRequest | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationStatement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MedicationStatementDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| MemberPlan | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| OperatingHours | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientHealthReaction | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientImmunization | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientImmunizationProtocol | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientMedicalProcedure | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientMedicalProcedureDetail | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PatientMedicationDosage | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PercentileBsdCareFeeAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PersonEducation | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PersonEmployment | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PersonLanguage | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PersonName | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PlanBenefit | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PlanBenefitItem | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PreventativeCareAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ProblemDefinition | Read | Read | Read |
| ProblemGoalDefinition | Read | Read | Read |
| ProviderNetworkContract | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ProviderNetworkTier | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PurchaserPlan | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| PurchaserPlanAssn | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ServiceAppointment | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| ServiceResource | Read | Read | Read |
| ServiceTerritory | Read | Read | Read |
| SharedSavingPaymentAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| StandardCareFeeAgreement | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| UnitOfMeasure | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| WorkType | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| WorkTypeCareSpecialty | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| WorkTypeCodeSetBundle | Read, Create, Edit | Read, Create, Edit | Read, Create, Edit |
| WorkTypeGroup | Read | Read | Read |

#### See Also

- [Salesforce Help: Experience Cloud Licenses](https://help.salesforce.com/articleView?id=users_license_types_communities.htm&language=en_US)