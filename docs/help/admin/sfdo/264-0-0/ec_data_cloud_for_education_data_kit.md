---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 914a7b53f6880310c49fea2821b690f731cdf9b641dca52c7711d5c6fa994c48
title: Education Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_data_cloud_for_education_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 152399fa9d3b9a1cb4812c495f6d7dc1d360e5f89da48db50c3f4be81e5b18bd
description: Populate your Data 360 implementation with the Education data kit. The data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. Use the components to import learner data into Data 360, fuel actionable insights, and power custom applications across the learner lifecycle.
products:
  - Education
release: "264"
---
# Education Data Kit

Populate your Data 360 implementation with the Education data kit. The data kit packages Data 360 components, such as data streams and calculated insights, and helps you deploy the components in your org. Use the components to import learner data into Data 360, fuel actionable insights, and power custom applications across the learner lifecycle.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and <span>Data 360</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e85">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e88">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e85 ">To view Education data kit:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e88 ">
            <p style="margin-bottom:0;">Education Cloud Full Access</p>
          </td>

        </tr>
      </tbody>
    </table>

## Bundles

The Education data kit provides prebuilt mappings to key Education Cloud data model objects (DMOs) in six bundles. To access custom fields in a data kit bundle, create these custom fields on the corresponding DMOs and then map them manually. See [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e128">Bundle</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e131">Mapped Objects</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Education Cloud</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>AcademicCredential</li>

                <li>Account</li>

                <li>ConstituentRole</li>

                <li>Contact</li>

                <li>ContactProfile</li>

                <li>ContactRequest</li>

                <li>IndividualApplication</li>

                <li>Learning</li>

                <li>LearningAchievement</li>

                <li>LearningCourse</li>

                <li>LearningFoundationItem</li>

                <li>LearningOutcomeItem</li>

                <li>LearningPathwayTemplate</li>

                <li>LearningPathwayTemplateItem</li>

                <li>LearningPathwayTmplPgmPlan</li>

                <li>LearningProgram</li>

                <li>LearningProgramPlan</li>

                <li>LearningProgramPlanRqmt</li>

                <li>ProgramTermApplnTimeline</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Academic Operations</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>AcademicSession</li>

                <li>AcademicTerm</li>

                <li>AcademicTermEnrollment</li>

                <li>AcademicTermRegstrnTimeline</li>

                <li>AcademicYear</li>

                <li>AttendanceEntry</li>

                <li>AttendancePolicy</li>

                <li>AttendancePolicySourceType</li>

                <li>AttendanceRecording</li>

                <li>AttendanceSourceData</li>

                <li>AttendanceSourceType</li>

                <li>CourseOffering</li>

                <li>CourseOfferingSchedule</li>

                <li>CourseOfferingScheduleTmpl</li>

                <li>LearningEquivalency</li>

                <li>LearningEqvAchvMapping</li>

                <li>Location</li>

                <li>PersonAcademicCredential</li>

                <li>Regulation</li>

                <li>RegulationClause</li>

                <li>RegulationClauseVersion</li>

                <li>RegulatoryAuthority</li>

                <li>RegulatoryCode</li>

                <li>RegulatoryCodeViolation</li>

                <li>RgltyCodeRegClauseVer</li>

                <li>RgltyCodeViolRegClVer</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Alumni Engagement</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>Account</li>

                <li>Assessment</li>

                <li>AssessmentEnvelope</li>

                <li>AssessmentEnvelopeItem</li>

                <li>AssessmentQuestion</li>

                <li>AssessmentQuestionAssignment</li>

                <li>AssessmentQuestionResponse</li>

                <li>AssessmentQuestionSet</li>

                <li>AssessmentQuestionVersion</li>

                <li>AssessmentSignature</li>

                <li>Benefit</li>

                <li>BenefitAssignment</li>

                <li>BenefitDisbursement</li>

                <li>BenefitSchedule</li>

                <li>BenefitScheduleAssignment</li>

                <li>BenefitSession</li>

                <li>BenefitType</li>

                <li>Contact</li>

                <li>GiftTransaction</li>

                <li>MentoringProfile</li>

                <li>PersonPublicProfile</li>

                <li>PersonPublicProfilePrefSet</li>

                <li>Program</li>

                <li>ProgramEnrollment</li>

                <li>ProviderOffering</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Fundraising</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>Account</li>

                <li>Campaign</li>

                <li>DonorGiftSummary</li>

                <li>GiftCommitment</li>

                <li>GiftCmtChangeAttrLog</li>

                <li>GiftCommitmentSchedule</li>

                <li>GiftDefaultDesignation</li>

                <li>Gift Designation</li>

                <li>GiftRefund</li>

                <li>GiftSoftCredit</li>

                <li>GiftTransactionDesignation</li>

                <li>GiftTransaction</li>

                <li>GiftTribute</li>

                <li>Opportunity</li>

                <li>OutreachSourceCode</li>

                <li>OutreachSummary</li>

                <li>PartyPhilanthropicAssessment</li>

                <li>PartyPhilanthropicIndicator</li>

                <li>PartyPhilanthropicMilestone</li>

                <li>PartyPhilanthropicOccurrence</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Recruiting and Admissions</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>AcademicInterest</li>

                <li>AcademicTarget</li>

                <li>ApplicationDecision</li>

                <li>ApplicationRecommendation</li>

                <li>ApplicationRecommender</li>

                <li>ApplicationReview</li>

                <li>ApplicationTimeline</li>

                <li>CourseCreditTransferAppln</li>

                <li>CourseOfferingRelationship</li>

                <li>EducInstitutionOffering</li>

                <li>EducInstSearchableProfile</li>

                <li>ExternalLearning</li>

                <li>IndividualApplication</li>

                <li>IndividualApplicationTask</li>

                <li>IndividualApplicationTaskItem</li>

                <li>Lead</li>

                <li>PreliminaryApplicationRef</li>

                <li>ProgramTermApplnTimeline</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e128 ">Student Success</td>

            <td data-label="Mapped Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e131 ">
              <ul>
                <li>Case</li>

                <li>CaseTeamMemberProgram</li>

                <li>Competency</li>

                <li>CompetencyRelatedObject</li>

                <li>CourseOfferingParticipant</li>

                <li>CourseOfferingPtcpResult</li>

                <li>CourseOfrPtcpActvtyGrd</li>

                <li>CourseOfrgRubricCriterion</li>

                <li>EducationalInfoRequest</li>

                <li>InvolvementGroup</li>

                <li>InvolvementGroupMember</li>

                <li>LearnerPathway</li>

                <li>LearnerPathwayItem</li>

                <li>LearnerProfile</li>

                <li>LearnerProgram</li>

                <li>LearnerProgramRequirement</li>

                <li>LearnerProgramRqmtProgress</li>

                <li>Opportunity</li>

                <li>PersonAffinity</li>

                <li>PersonDisability</li>

                <li>PersonEducation</li>

                <li>PersonEmployment</li>

                <li>PersonExamination</li>

                <li>PersonLanguage</li>

                <li>PersonTrait</li>

                <li>SuccessTeam</li>

                <li>WatchlistedLearner</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Calculated Insights

The Education data kit also provides calculated insights out-of-the-box to help you understand learner behavior.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e660">Bundle</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e663">Calculated insights</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e660 ">Education Cloud</td>

            <td data-label="Calculated insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e663 ">
              <ul>
                <li>Education Application with Academic Term</li>

                <li>HESA Academic Term Enrl Learning Program</li>

                <li>HESA Course Prerequisite</li>

                <li>HESA Student Language</li>

                <li>HESA Student Language Unified Individual</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e660 ">Alumni Engagement</td>

            <td data-label="Calculated insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e663 ">
              <ul>
                <li>Comprehensive Engagements</li>

                <li>Comprehensive with Unified Individual</li>

                <li>Philanthropic Status</li>

                <li>Status of Giving</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e660 ">Student Success</td>

            <td data-label="Calculated insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e663 ">Student Course Percentage Calculator</td>

          </tr>
        </tbody>
      </table>

## Identity Resolution

The Education data kit contains an identity resolution ruleset, which includes match and reconciliation rules that link multiple sources of data into a unified profile.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e754">Bundle</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d85199e757">Calculated insights</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Bundle" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e754 ">Alumni Engagement</td>

            <td data-label="Calculated insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d85199e757 ">
              <p style="margin-bottom:0;">EDU Alumni Identity Resolution Ruleset</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[Deploy an Education Data Kit Data Stream](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_deploy_an_education_data_kit_data_stream.htm&release=264.0.0&type=5)**  
    Deploy an Education data kit data stream to collect data from Education Cloud and store it in Data 360.
- **[Enable Calculated Insights for the Education Data Kit](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_cloud_for_education_enable_calculated_insights.htm&release=264.0.0&type=5)**  
    To use the calculated insights that come with the Education data kit, create and activate the calculated insights from the installed data kit in Data 360. A calculated insight is a multidimensional metric that you can analyze and use to build segments.