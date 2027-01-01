---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4e8cc30e0e06f72a0a5226d40a8cb15b48fac12bbeb9ac8c7f57d32d751b266
title: Intake Assessments for Support Programs in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_intake_assessments_for_support_programs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_intake_assessments_for_support_programs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55ab74e919fe640604510da580963a0cb08717e29aa75bae5e2eed2bc50e0a1a
description: Add predefined assessments to Student Success and Mentoring programs to collect learner needs during enrollment. Advisors and mentoring facilitators review responses linked to program enrollments to guide support and mentor matching.
products:
  - Education
release: "264"
---
# Intake Assessments for Support Programs in Education Cloud

Add predefined assessments to Student Success and Mentoring programs to collect learner needs during enrollment. Advisors and mentoring facilitators review responses linked to program enrollments to guide support and mentor matching.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

Understanding every enrolled learner's challenges, goals, and aspirations are critical to providing a rewarding learning experience. Use the Education Cloud Student Success and Mentoring apps to model various programs and track the allocation of benefits across the institution, helping you to more effectively meet learner requirements. You can even publish the programs that you offer on your learner portal, so learners can view details and self-enroll.

## Use Assessment Questions in Advising and Mentoring Programs

In Student Success and Mentoring, you can add an assessment with predefined questions to a program. The assessment questionnaire appears in the portal when a learner enrolls in the program. Automation saves the submitted responses as records related to the program enrollment. Advisors and mentorship facilitators can review the responses to clearly understand the learner's requirements and determine if the program meets their needs and how best to support them.

## Benefits in Advising and Mentoring Programs

Advising and mentoring programs offer benefits where the category of the benefit type is advising or mentoring, respectively. When a learner enrolls in a program, they're automatically enrolled in the respective advising or mentoring benefit, and the system creates a benefit assignment record. Learners participating in advising programs can then schedule an appointment with an assigned success team member for the program, which automatically creates a benefit disbursement. The status of the benefit disbursement updates based on the appointment. For a mentoring program, mentors can register as a provider of the benefit in the mentor portal Experience Cloud site. Mentoring facilitators can then use the assessments to connect a mentee with a mentor on the benefit assignment record.

## Automation Tools for Program Enrollment

Education Cloud includes these integration procedures, flows, and invocable actions that automate the processes in program enrollment.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d167030e96">Resource API Name</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d167030e99">Type</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d167030e102">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">EDUProgramMgmt_EnrollInProgram</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Integration Procedure</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">
              <p>Enrolls the learner in the support program and:</p>
              <ul>
                <li>Creates a program enrollment record.</li>

                <li>Creates a benefit assignment record.</li>

                <li>Creates a task for the learner to schedule an appointment with the
                  advisor.<div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                    <div class="slds-media slds-media_responsive">
                      <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                      <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To provide access to tasks, turn on Edit Tasks and Access
                        Activities in the learner's profile permissions.</div>
                    </div>
                  </div>
                </li>

                <li>Creates a case with related records if the program has a success team and no
                  open case of the specific record type exists for the account.</li>

                <li>Associates the assessment record with the program enrollment, if
                  applicable.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">createBenefitDisbursementForServiceAppointment</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Invocable Action</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Creates a benefit disbursement record for every service appointment ID.</td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">CreateBnftDisbForAppt</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Invokes the <span class="apiname">createBenefitDisbursementForServiceAppointment</span>
              invocable action.</td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">UpdateBnftDisbByAppt</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Updates the status of the existing benefit disbursement, or creates
              one.</td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">BatchGenBenefitDisb</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Runs daily batch jobs that invoke the <span class="apiname">CreateBnftDisbForAppt</span>
              flow.</td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 "> CreateMentorEnrollmentRec </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Creates a constituent role record of Mentor for benefit providers upon the
              creation of a benefit provider record. </td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">CreateMenteeEnrollmentRec</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 "> Creates a benefit assignment record and a constituent role record of Mentee
              for a contact upon the creation of a program enrollment record. </td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 "> ShareMentoringRecords </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">
              <p>Shares records between the mentor and mentee for Experience Cloud Site access.
              </p>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> This flow automatically shares records. Internal Public Read access on
                    Program Enrollment causes the flow to fail.</div>
                </div>
              </div>
            </td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 ">CreaUpdtCtctCtctRelaRec</td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 "> Creates or updates contact contact relationship records for benefit providers
              that represent the relationship between mentors and mentees. </td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 "> UpdateMentorCstnRoleRec </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Updates a constituent role record to inactive when the associated provider
              offering record is inactive.</td>

          </tr>
          <tr class="">
            <td data-label="Resource API Name" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e96 "> DeactvMenteeCstnRoleRec </td>

            <td data-label="Type" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e99 ">Flow</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d167030e102 ">Deactivates the constituent role record for a mentee when the program
              enrollment ends. </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note A program enrollment record can be created irrespective of the status of the program. We recommend that you implement restrictions as required in your org.

- **[Create an Intake Assessment Question](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_intake_assessment_question.htm&release=264.0.0&type=5)**  
    Create multiple questions to assemble an assessment for Education Cloud support programs. Choose a data type and category for each question, enter the text learners see, and activate the question.
- **[Intelligent Question Generation for Education Cloud](https://help.salesforce.com/s/articleView?id=sfdo.ec_intelligent_question_generation.htm&release=264.0.0&type=5)**  
    Intelligent Question Generation uses Einstein generative AI and a predefined prompt template to draft support-program intake questions. Add instructions to tailor drafts, then review and edit them before creating an assessment.
- **[Create Intake Assessment Questions with Einstein](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_intake_assessment_questions_with_einstein.htm&release=264.0.0&type=5)**  
    Create intake assessment questions using Intelligent Question Generation with Einstein generative AI.
- **[Create an Intake Assessment for a Support Program](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_intake_assessment_for_a_support_program.htm&release=264.0.0&type=5)**  
    Create an Omni Process that shows assessment questions and captures responses when learners enroll in a program.