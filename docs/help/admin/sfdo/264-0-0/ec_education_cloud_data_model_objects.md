---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b935ecc212d38ca5150969db94ed56659ac560d5dcb3e53bb77d8a1a33adcc7
title: Education Cloud Data Model Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_education_cloud_data_model_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_education_cloud_data_model_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d93d1b25bf045a7fab8dc73d1bcc2339440dddbc02a41c803a77cee55f05655d
description: Access education-specific data model objects (DMOs) within Data 360 to bring learner data from external learning management, student information, engagement, advancement, and enterprise resource planning systems into Data 360. Then you can harmonize the data to build segments, create calculated insights, and analyze key metrics.
products:
  - Education
release: "264"
---
# Education Cloud Data Model Objects

Access education-specific data model objects (DMOs) within Data 360 to bring learner data from external learning management, student information, engagement, advancement, and enterprise resource planning systems into Data 360. Then you can harmonize the data to build segments, create calculated insights, and analyze key metrics.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29817e80">Education Cloud DMOs</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29817e83">Fundraising DMOs</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Education Cloud DMOs" class="slds-cell-wrap" style="vertical-align:top;" headers="d29817e80 ">
            <ul>
              <li> AcademicCredential </li>

              <li>AcademicInterest</li>

              <li> AcademicSession </li>

              <li> AcademicTarget </li>

              <li> AcademicTermEnrollment </li>

              <li> AcademicYear </li>

              <li>AcadTermEnrlPolicyRuleLog</li>

              <li> ActionPlan </li>

              <li> ActionPlanItem </li>

              <li> ActionPlanTemplate </li>

              <li> ActionPlanTemplateItem </li>

              <li> ActionPlanTemplateVersion </li>

              <li> ActionPlanTemplateAssignment </li>

              <li> ApplicationDecision </li>

              <li> ApplicationRecommender </li>

              <li> ApplicationTask </li>

              <li> ApplicationTaskItem </li>

              <li> Assessment </li>

              <li> AssessmentQuestion </li>

              <li> AssessmentQuestionSet </li>

              <li> AssessmentQuestionAssignment </li>

              <li> AssessmentQuestionResponse </li>

              <li> AssessmentQuestionVersion </li>

              <li> AttendanceEntry </li>

              <li> AttendancePolicy </li>

              <li> AttendancePolicySourceType </li>

              <li> AttendanceRecording </li>

              <li> AttendanceSourceData </li>

              <li> AttendanceSourceType </li>

              <li> CaseTeamParticipantProgram </li>

              <li> Competency </li>

              <li>CompetencyRelatedObject</li>

              <li> ConstituentRole </li>

              <li>ContactRequest</li>

              <li> CourseCreditTransferAppln</li>

              <li> CourseOfferingParticipant </li>

              <li> CourseOfferingParticipantResult </li>

              <li> CourseOfferingRelationship</li>

              <li>CourseOfferingRgstrTimeline</li>

              <li> CourseOfferingScheduleTmpl </li>


              <li> CourseOfrPtcpActvtyGrd</li>

              <li> CourseOfrgRubricCriterion</li>


              <li> EducationalInfoRequest </li>

              <li>EducInstitutionOffering</li>

              <li>EducInstSearchableProfile</li>

              <li>ExternalLearning</li>

              <li>ExternalLearningPtcpResult</li>

              <li>ExtlPtcpRsltLrnrPgmRqmt</li>

              <li>InvolvementGroup</li>

              <li>InvolvementGroupMember</li>

              <li>LearnerCampusSpacesActivity</li>

              <li>LearningEquivalency</li>

              <li>LearningEqvAchvMapping</li>

              <li>LearnerLearningSystemActivity</li>

              <li> LearnerPathway </li>

              <li> LearnerPathwayItem </li>

              <li> LearnerProgram </li>

              <li> LearnerProgramRequirement </li>

              <li> LearnerProgramRqmtProgress </li>

              <li> Learning </li>

              <li> LearningAchievement </li>

              <li> LearningAchievementConfig </li>

              <li> LearningCourse </li>

              <li> LearningFoundationItem </li>

              <li> LearningOutcomeItem </li>

              <li> LearningPathwayTemplate </li>

              <li> LearningPathwayTemplateItem </li>

              <li> LearningPathwayTmplPgmPlan </li>

              <li> LearningProgram </li>

              <li> LearningProgramPlan </li>

              <li> LearningProgramPlanRqmt </li>

              <li>MealCardActivityId</li>

              <li> MentoringProfile </li>

              <li> PartyPartyRelationship </li>

              <li> PersonAcademicCredential </li>

              <li>PersonAffinity</li>

              <li> PersonDisability </li>

              <li> PersonPublicProfile </li>

              <li> PersonPublicProfilePrefSet </li>

              <li>PersonTrait</li>

              <li>PetitionableOutcome</li>

              <li>PetitionType</li>

              <li> ProgramTermApplicationTimeline </li>

              <li> ProviderOffering </li>

              <li>SearchResource</li>

              <li> SuccessTeam </li>

              <li> WatchlistedLearner </li>

              <li> WorkTypeGroupRole </li>

            </ul>
          </td>

          <td data-label="Fundraising DMOs" class="slds-cell-wrap" style="vertical-align:top;" headers="d29817e83 ">
            <ul>
              <li> DocGenerationQueryResult </li>

              <li>DonorGiftConcept</li>

              <li> DonorGiftConceptOpportunity </li>

              <li> DonorGiftSummary </li>

              <li>GiftActuarialEntry</li>

              <li>GiftAgreement</li>

              <li> GiftBatch </li>

              <li> GiftCommitment </li>

              <li> GiftCmtChangeAttrLog </li>

              <li> GiftCommitmentSchedule </li>

              <li> GiftDefaultDesignation </li>

              <li> GiftDesignation </li>

              <li> GiftEntry </li>

              <li> GiftRefund </li>

              <li> GiftSoftCredit </li>

              <li>GiftStewardship</li>

              <li>GiftStewardshipActivity</li>

              <li> GiftTransaction </li>

              <li> GiftTransactionDesignation </li>

              <li> GiftTribute </li>

              <li>GiftValueForecast</li>

              <li> OutreachSourceCode </li>

              <li> OutreachSummary </li>

              <li>PartyCategory</li>


              <li>PartyPhilanthropicAssessment</li>


              <li>PartyPhilanthropicIndicator</li>

              <li>PartyPhilanthropicMilestone</li>

              <li>PartyPhilanthropicOccurrence</li>

              <li>PartyPhilanthropicRsrchPrfl</li>

              <li> PaymentInstrument </li>

              <li>PlannedGift</li>

              <li>PlannedGiftAnnuityRate</li>

              <li>PlannedGiftPerformance</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To use Data Governance features, grant permissions to the listed objects according to [Assign Data Access](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_access.htm&language=en_US). If you have more than one data space, you must grant access to objects in each data space. Object names in non default data spaces follow the convention of <DataSpace Prefix>\_<Object Name>.

After you import your education data into Data 360, map the data to the required DMOs before you use the data for segmentation, activation, analytics, or any other operation. To get started with data mapping, add a connected data source to Data 360. After you connect a source, Data 360 accesses the source so that you can create mapping sets between the objects and fields within it and Data 360.

To see a list of all data model objects in Data 360's standard model, see [Standard Data Model Objects (DMOs)](https://developer.salesforce.com/docs/atlas.en-us.c360a_api.meta/c360a_api/c360dm_datamodelobjects.htm).