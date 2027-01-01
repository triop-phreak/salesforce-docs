---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c98b62bf4abaa74e08955a1e736038bd5a1867619aecf71aed92de988f6e940
title: Public Sector Data Streams and Data Mapping
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_data_streams_data_mapping_list.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_data_streams_data_mapping_list.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6dcc59c175f7aabf7528da8a37c59ac08b7bdc956662432e45389fe450537966
description: The Public Sector data kits contain predefined data streams that map data model objects in Data 360 to similar objects in Public Sector. Data streams enable a flow of near real-time data from your Public Sector org to Data 360.
products:
  - Public Sector
release: "264"
---
# Public Sector Data Streams and Data Mapping

The Public Sector data kits contain predefined data streams that map data model objects in Data 360 to similar objects in Public Sector. Data streams enable a flow of near real-time data from your Public Sector org to Data 360.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Public Sector Data Streams and Data Mapping

The fields on the data model objects in Data 360 are mapped to the corresponding fields on the source objects in Public Sector. You can map other fields as required, or delete the mappings that you don’t use.

The data stream name includes the OrgAlias as the suffix, which is the alias of the Public Sector org.

  
| Data Stream Name | Data Source Object Name | Data Model Object Name |
| --- | --- | --- |
| Account\_OrgAlias | Account | Account, Party |
| AccountAccountRelation\_OrgAlias | AccountAccountRelation | AccountRelationship |
| AccountContactRelation\_OrgAlias | AccountContactRelation | AccountContact |
| Accreditation\_OrgAlias | Accredation | Party Accreditation |
| ActionPlan\_OrgAlias | ActionPlan | ActionPlan |
| ActionPlanItem\_OrgAlias | ActionPlanItem | ActionPlanItem |
| ActionPlanTemplate\_OrgAlias | ActionPlanTemplate | ActionPlanTemplate |
| ActionPlanTemplateAssignment\_OrgAlias | ActionPlanTemplateAssignment | ActionPlanTemplateAssignment |
| ActionPlanTemplateItem\_OrgAlias | ActionPlanTemplateItem | ActionPlanTemplateItem |
| ActionPlanTemplateVersion\_OrgAlias | ActionPlanTemplateVersion | ActionPlanTemplateVersion |
| ApplicationForm\_OrgAlias | ApplicationForm | Application |
| ApplicationFormEvaluation\_OrgAlias | ApplicationFormEvaluation | ApplicationReview |
| ApplicationFormRelation\_OrgAlias | ApplicationFormRelation | ApplicationItem |
| Assessment\_OrgAlias | Assessment | Assessment |
| AssessmentQuestion\_OrgAlias | AssessmentQuestion | AssessmentQuestion |
| AssessmentQuestionAssignment\_OrgAlias | AssessmentQuestionAssignment | AssessmentQuestionAssignment |
| AssessmentQuestionResponse\_OrgAlias | AssessmentQuestionResponse | AssessmentQuestionResponse |
| AssessmentQuestionVersion\_OrgAlias | AssessmentQuestionVersion | AssessmentQuestionVersion |
| Award\_OrgAlias | Award | PartyAward |
| Benefit\_OrgAlias | Benefit | Benefit |
| BenefitAssignment\_OrgAlias | BenefitAssignment | BenefitAssignment |
| BenefitAssignmentAdjustment\_OrgAlias | BenefitAssignmentAdjustment | BenefitAssignmentAdjustment |
| BenefitDisbursement\_OrgAlias | BenefitDisbursement | BenefitDisbursement |
| BenefitDisbursementAdj\_OrgAlias | BenefitDisbursementAdj | BenefitDisbursementAdjustment |
| BenefitItemCode\_OrgAlias | BenefitItemCode | BenefitItemCode |
| BenefitSchedule\_OrgAlias | BenefitSchedule | BenefitSchedule |
| BenefitScheduleAssignment\_OrgAlias | BenefitScheduleAssignment | BenefitScheduleAssignment |
| BenefitSession\_OrgAlias | BenefitSession | BenefitSession |
| BenefitSpecialty\_OrgAlias | BenefitSpecialty | BenefitSpecialty |
| BenefitType\_OrgAlias | BenefitType | BenefitType |
| BoardCertification\_OrgAlias | BoardCertification | PartyBoardCertification |
| BusinessLicense\_OrgAlias | BusinessLicense | PartyBusinessLicense |
| BusinessLicenseApplication\_OrgAlias | BusinessLicenseApplication | Application, AuthorizationApplication |
| BusinessType\_OrgAlias | BusinessType | BusinessType |
| CarePlan\_OrgAlias | CarePlan | CarePlan |
| CarePlanTemplate\_OrgAlias | CarePlanTemplate | CarePlanTemplate |
| CarePlanTemplateBenefit\_OrgAlias | CarePlanTemplateBenefit | CarePlanTemplateBenefit |
| CarePlanTemplateGoal\_OrgAlias | CarePlanTemplateGoal | CarePlanTemplateGoal |
| CareProviderFacilitySpecialty\_OrgAlias | CareProviderFacilitySpecialty | HealthcareProviderFacilitySpecialty |
| CareSpecialty\_OrgAlias | CareSpecialty | CareSpecialty |
| Case\_OrgAlias | Case | Case |
| CaseEpisode\_OrgAlias | CaseEpisode | CaseEpisode |
| CaseParticipant\_OrgAlias | CaseParticipant | CaseParticipant |
| CaseProceeding\_OrgAlias | CaseProceeding | CaseProceeding |
| CaseProceedingComplaint\_OrgAlias | CaseProceedingComplaint | CaseProceedingComplaint |
| CaseProceedingInfraction\_OrgAlias | CaseProceedingInfraction | CaseProceedingInfraction |
| CaseProceedingParticipant\_OrgAlias | CaseProceedingParticipant | CaseProceedingParticipant |
| CaseProceedingResult\_OrgAlias | CaseProceedingResult | CaseProceedingResult |
| Claim\_OrgAlias | Claim | Claim |
| ClaimItem\_OrgAlias | ClaimItem | ClaimItem |
| ClaimParticipant\_OrgAlias | ClaimParticipant | ClaimParticipant |
| CodeSet\_OrgAlias | Codeset | Codeset |
| CodeSetBundle\_OrgAlias | CodesetBundle | CodesetBundle |
| ComplaintCase\_OrgAlias | ComplaintCase | ComplaintCase |
| ComplaintParticipant\_OrgAlias | ComplaintParticipant | ComplaintParticipant |
| Contact\_OrgAlias | Contact | AccountContact, Individual, Party |
| ContactContactRelation\_OrgAlias | ContactContactRelation | PartyRelatedParty |
| ContactPointAddress\_OrgAlias | ContactPointAddress | ContactPointAddress |
| ContactPointEmail\_OrgAlias | ContactPointEmail | ContactPointEmail |
| ContactPointPhone\_OrgAlias | ContactPointPhone | ContactPointPhone |
| ContentDocument\_OrgAlias | ContentDocument | ContentDocument |
| CourseOffering\_OrgAlias | CourseOffering | CourseOffering |
| CustodyChainEntry\_OrgAlias | CustodyChainEntry | CustodyChainEntry |
| CustodyItem\_OrgAlias | CustodyItem | CustodyItem |
| CustodyItemRelation\_OrgAlias | CustodyItemRelation | CustodyItemRelation |
| CustodyItemRgltyCodeVio\_OrgAlias | CustodyItemRgltyCodeVio | CustodyItemRegulatoryCodeViolation |
| Employee2\_OrgAlias | Employee2 | Employee |
| Employment\_OrgAlias | Employment | Employment |
| EmploymentOffer\_OrgAlias | EmploymentOffer | EmploymentOffer |
| EmploymentOfferVettingEval\_OrgAlias | EmploymentOfferVettingEval | EmploymentOfferVettingEvaluation |
| EngagementChannelType\_OrgAlias | EngagementChannelType | EngagementChannelType |
| EngagementTopic\_OrgAlias | EngagementTopic | EngagementTopic |
| GoalAssignment\_OrgAlias | GoalAssignment | GoalAssignment |
| GoalDefinition\_OrgAlias | GoalDefinition | GoalDefinition |
| HealthcareFacility\_OrgAlias | HealthcareFacility | HealthcareFacility |
| HealthcarePractitionerFacility\_OrgAlias | HealthcarePractitionerFacility | HealthcarePractitionerFacility |
| HealthcareProvider\_OrgAlias | HealthcareProvider | HealthcareProvider |
| HealthcareProviderSpecialty\_OrgAlias | HealthcareProviderSpecialty | HealthcareProviderSpecialty |
| Individual\_OrgAlias | Individual | Individual |
| IndividualApplication\_OrgAlias | IndividualApplication | BenefitApplication |
| JobPosition\_OrgAlias | JobPosition | JobPosition |
| JobPositionPayGrade\_OrgAlias | JobPositionPayGrade | JobPositionPayGrade |
| JobPstnRecruitmentRqs\_OrgAlias | JobPstnRecruitmentRqs | JobPositionRecruitmentRequisition |
| Occupation\_OrgAlias | Occupation | Occupation |
| OperatingHours\_OrgAlias | OperatingHours | OperatingHours |
| Opportunity\_OrgAlias | Opportunity | Opportunity |
| PartyExpense\_OrgAlias | PartyExpense | PartyExpense |
| PartyFinancialAsset\_OrgAlias | PartyFinancialAssest | PartyFinancialAssest |
| PartyIncome\_OrgAlias | PartyIncome | PartyIncome |
| PartyProfile\_OrgAlias | PartyProfile | PartyProfile |
| PartyProfileAddress\_OrgAlias | PartyProfileAddress | PartyProfileAddress |
| PartyRelationshipGroup\_OrgAlias | PartyRelationshipGroup | Account, Household, Party |
| PartyRoleRelation\_OrgAlias | PartyRoleRelation | PartyRelationshipType |
| PayGrade\_OrgAlias | PayGrade | PayGrade |
| PayGradeStep\_OrgAlias | PayGradeStep | PayGradeStep |
| PayGradeStepLocation\_OrgAlias | PayGradeStepLocation | PayGradeStepLocation |
| PaymentRequest\_OrgAlias | PaymentRequest | PaymentRequest |
| PaymentRequestLine\_OrgAlias | PaymentRequestLine | PaymentRequestLine |
| PersonDisability\_OrgAlias | PersonDisability | PersonDisability |
| PersonEducation\_OrgAlias | PersonEducation | PersonEducation |
| PersonEmployment\_OrgAlias | PersonEmployment | PersonEmployment |
| PersonExamination\_OrgAlias | PersonExamination | PersonExamination |
| PersonLifeEvent\_OrgAlias | PersonLifeEvent | PersonLifeEvent |
| Position\_OrgAlias | Position | Position |
| PositionPayGrade\_OrgAlias | PositionPayGrade | PositionPayGrade |
| Product2\_OrgAlias | Product2 | Product |
| Program\_OrgAlias | Program | Program |
| ProgramEnrollment\_OrgAlias | ProgramEnrollment | ProgramEnrollment |
| PublicComplaint\_OrgAlias | PublicComplaint | Complaint |
| RecruitmentContentSection\_OrgAlias | RecruitmentContentSection | RecruitmentContentSection |
| RecruitmentPosting\_OrgAlias | RecruitmentPosting | RecruitmentPosting |
| RecruitmentPostingCntntSect\_OrgAlias | RecruitmentPostingCntntSect | RecruitmentPostingContentSection |
| RecruitmentRequisition\_OrgAlias | RecruitmentRequisition | RecruitmentRequisition |
| RecruitmentRequisitionLoc\_OrgAlias | RecruitmentRequisitionLoc | RecruitmentRequisitionLocation |
| RecurrenceSchedule\_OrgAlias | RecurrenceSchedule | RecurrenceSchedule |
| Referral\_OrgAlias | Referral | Referral |
| RegulatoryAuthority\_OrgAlias | RegulatoryAuthority | RegulatoryAuthority |
| RegulatoryCode\_OrgAlias | RegulatoryCode | RegulatoryCode |
| RegulatoryCodeViolation\_OrgAlias | RegulatoryCodeViolation | RegulatoryCodeViolation |
| TimeSlot\_OrgAlias | TimeSlot | OperatingHoursTimeSlot |
| VettingEvaluation\_OrgAlias | VettingEvaluation | VettingEvaluation |
| ViolationEnforcementAction\_OrgAlias | ViolationEnforcementAction | ViolationEnforcementAction |
| ViolationType\_OrgAlias | ViolationType | ViolationType |
| Visit\_OrgAlias | Visit | Visit |
| Visitor\_OrgAlias | Visitor | Visitor |

## Supply Chain Resiliency Data Streams and Data Mapping (Pilot)

The Supply Chain Resiliency data kit contains predefined data streams that map data model objects in Data 360 to similar objects in Public Sector. The data stream name includes the OrgAlias as the suffix, which is the alias of the Public Sector org.

  
| Data Stream Name | Data Source Object Name | Data Model Object Name |
| --- | --- | --- |
| Account\_OrgAlias | Account | Account |
| AccountAccountRelation\_OrgAlias | AccountAccountRelation | AccountRelationship |
| Address\_OrgAlias | Address | Address |
| AssociatedLocation\_OrgAlias | AssociatedLocation | AccountLocation |
| Contract\_OrgAlias | Contract | Contract |
| Location\_OrgAlias | Location | Location |
| PartyRoleRelation\_OrgAlias | PartyRoleRelation | PartyRelationshipType |
| Product2\_OrgAlias | Product2 | Product |
| Program\_OrgAlias | Program | Program |
| ProgramProduct\_OrgAlias | ProgramProduct | ProgramProduct |
| Risk\_OrgAlias | Risk | Risk |
| RiskImpactedRecord\_OrgAlias | RiskImpactedRecord | RiskImpactedRecord |
| SalesContractLine\_OrgAlias | SalesContractLine | ContractLine |
| Supplier\_OrgAlias | Supplier | Supplier |
| SupplierProduct\_OrgAlias | SupplierProduct | SupplierProduct |
| SupplierProductLocation\_OrgAlias | SupplierProductLocation | SupplierProductLocation |
| SupplierProductRelation\_OrgAlias | SupplierProductRelation | SupplierProductRelation |
| SupplierRiskScore\_OrgAlias | SupplierRiskScore | SupplierRiskScore |

## Tax and Revenue Management Data Streams and Data Mapping

The Tax and Revenue Management data kit contains predefined data streams that map Account and Identity Document from the Public Sector org to platform data model objects in Data 360. The data stream name includes the OrgAlias as the suffix, which is the alias of the Public Sector org.

  
| Data Stream Name | Data Source Object Name | Data Model Object Name |
| --- | --- | --- |
| Account\_OrgAlias | Account | Account, Party, Individual |
| IdentityDocument\_OrgAlias | IdentityDocument | PartyIdentification |