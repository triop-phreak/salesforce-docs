---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44f0407a941f00ad67f70abc365893ce3f03d7e4f2c3999b23530d70f24bec65
title: Education Cloud Standard Objects
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/edu-cloud-standard-objects.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/edu-cloud-standard-objects.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ad3ff0aa46ff5eeeb941fd7a5ed7d832ca9cb30bf081a16e6cc27c4bd15349fe
products:
  - Education
---

# Education Cloud Standard Objects

This section lists standard objects available for use with Education Cloud.

|Required Editions|
|-----------------|
|Available in: Lightning Experience in **Performance**, **Enterprise**, **Developer**, and **Unlimited** editions that have Education Cloud enabled.|

Some fields may not be listed for some objects. To see the system fields for each object, see [System Fields](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/system_fields.htm) in the *Object Reference for Salesforce and Lightning Platform*.

To verify the complete list of fields for an object, use a describe call from the API or inspect with an appropriate tool. For example, inspect the WSDL or use a schema viewer.

-   **[AcademicAccessLog](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicaccesslog.md)**  


    Represents an immutable log entry that tracks when a user's access to course-related data is granted or revoked. This object is available in API version 68.0 and later.

-   **[AcademicCatalog](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccatalog.md)**  


    Represents a collection of learnings offered at any level of the academic hierarchy over a defined timeframe to fulfill learning program plans. This object is available in API version 69.0 and later.

-   **[AcademicCatalogAcademicLevel](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccatalogacademiclevel.md)**  


    Represents an academic level that an academic catalog applies to, such as undergraduate, and the period when the catalog applies to that level. This object is available in API version 69.0 and later.

-   **[AcademicCredential](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiccredential.md)**  


    A credential which can be earned by learners. This object is available in API version 59.0 and later.

-   **[AcademicEnrollment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicenrollment.md)**  


    Represents a learner's enrollment at an academic level. This object is available in API version 69.0 and later.

-   **[AcademicEnrollmentCatalog](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicenrollmentcatalog.md)**  


    Represents an academic catalog whose requirements and rules apply to a learner's academic enrollment during a specific period. This object is available in API version 69.0 and later.

-   **[AcademicInterest](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicinterest.md)**  


    Represents a person's academic interest. This object is available in API version 62.0 and later.

-   **[AcademicLeave](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicleave.md)**  


    Represents a leave from an academic enrollment. This object is available in API version 69.0 and later.

-   **[AcademicLevel](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academiclevel.md)**  


    Represents an academic level, such as undergraduate or graduate. This object is available in API version 69.0 and later.

-   **[AcademicOrder](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicorder.md)**  


    Represents a junction between an academic interval, such as an academic term, and an order. This object is available in API version 66.0 and later.

-   **[AcademicReviewRequest](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicreviewrequest.md)**  


    Represents the details of the review request for an academic curriculum. This object is available in API version 67.0 and later.

-   **[AcademicReviewRequestItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicreviewrequestitem.md)**  


    Represents a junction between academic review request and the related items. This object is available in API version 67.0 and later.

-   **[AcademicRole](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicrole.md)**  


    Represents an institution-defined, centralized role that consolidates various locally defined role picklist values into a shared identity for data access management. This object is available in API version 68.0 and later.

-   **[AcademicRoleMapping](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicrolemapping.md)**  


    Represents a mapping between a locally defined role value and a standard academic role. This object is available in API version 68.0 and later.

-   **[AcademicRoleObjectAccess](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicroleobjectaccess.md)**  


    Represents the access level that an academic role has for a specific object. This object is available in API version 68.0 and later.

-   **[AcademicSession](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicsession.md)**  


    Records course offering period. Specifies time periods based on an institution’s calendar whether that is semesters, quarters, trimesters, or other terms. This object is available in API version 57.0 and later.

-   **[AcademicTarget](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictarget.md)**  


    Represents a recruiting goal for an academic term, capturing the target number of prospects, applicants, admits, or enrollees for a given target type and scope. This object is available in API version 68.0 and later.

-   **[AcademicTerm](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicterm.md)**  


    Defines an academic period which may hold other more defined time periods within it to create a specific time for reporting and offerings. This object is available in API version 57.0 and later.

-   **[AcademicTermEnrollment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermenrollment.md)**  


    Represents information about a student's enrollment in an Academic Term. This object is available in API version 57.0 and later.

-   **[AcademicTermEnrollmentCampus](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermenrollmentcampus.md)**  


    Represents a campus that a learner attends during an academic term, including the primary campus and any additional campuses for that term. This object is available in API version 69.0 and later.

-   **[AcademicTermPolicyRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermpolicyrule.md)**  


    Represents a junction between Academic Term and Expression Set objects where an expression set is used as a policy rule for the academic term. This object is available in API version 63.0 and later.

-   **[AcadTermEnrlPolicyRuleLog](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-acadtermenrlpolicyrulelog.md)**  


    Represents the log of the policy rule calculation runs for an academic term enrollment. This object is available in API version 64.0 and later.

-   **[AcademicTermRegstrnTimeline](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academictermregstrntimeline.md)**  


    Represents the registration time window for an academic term. This object is available in API version 64.0 and later.

-   **[AcademicYear](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-academicyear.md)**  


    Defines an academic year period. This object is available in API version 57.0 and later.

-   **[AccessDelegationRequest](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-accessdelegationrequest.md)**  


    Represents a request submitted by a user to delegate access to and permit actions upon specific information. This object is available in API version 68.0 and later.

-   **[ApplicationDecision](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationdecision.md)**  


    Represents information about the academic standing of an applicant. This object is available in API version 57.0 and later.

-   **[ApplicationRecommendation](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationrecommendation.md)**  


    Represents information about the recommendation for an individual application. This object is available in API version 57.0 and later.

-   **[ApplicationRecommender](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationrecommender.md)**  


    Represents a junction between an individual application and the recommender of the application. This object is available in API version 57.0 and later.

-   **[ApplicationRenderMethod](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationrendermethod.md)**  


    Represents how a part of an application can be rendered. This object is available in API version 60.0 and later.

-   **[ApplnRenderMethodAssignment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applnrendermethodassignment.md)**  


    Represents an assignment of the application render method to a component that's rendered in the application. This object is available in API version 60.0 and later.

-   **[ApplicationReview](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationreview.md)**  


    Represents a review performed against the specified application. This object is available in API version 57.0 and later.

-   **[ApplicationSectionDefinition](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationsectiondefinition.md)**  


    Represents the section of an application. This object is available in API version 59.0 and later.

-   **[ApplicationStageDefExt](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationstagedefext.md)**  


    Represents the translation of a stage of an application. This object is available in API version 68.0 and later.

-   **[ApplicationStageDefinition](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationstagedefinition.md)**  


    Represents a stage of an application. This object is available in API version 59.0 and later.

-   **[ApplnStageSectionDefinition](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applnstagesectiondefinition.md)**  


    Represents a junction between an application stage definition and application section definition. This object is available in API version 59.0 and later.

-   **[ApplicationTimeline](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-applicationtimeline.md)**  


    Represents the milestone dates in the application process. This object is available in API version 57.0 and later.

-   **[AttendanceEntry](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendanceentry.md)**  


    Represents a contact's attendance status. This object is available in API version 68.0 and later.

-   **[AttendancePolicy](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancepolicy.md)**  


    Represents the rules that define how attendance is captured, interpreted, and determined in an institution's academic environment. This object is available in API version 68.0 and later.

-   **[AttendancePolicySourceType](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancepolicysourcetype.md)**  


    Represents the junction between an attendance policy and an attendance source type. This object is available in API version 68.0 and later.

-   **[AttendanceRecording](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancerecording.md)**  


    Represents a single attendance-taking occurrence. This object is available in API version 68.0 and later.

-   **[AttendanceSourceData](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancesourcedata.md)**  


    Represents a raw attendance signal that's captured by a system, device, or user action before it's resolved into a final attendance outcome. This object is available in API version 68.0 and later.

-   **[AttendanceSourceType](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-attendancesourcetype.md)**  


    Represents the type of system or method that captures the raw attendance signal. This object is available in API version 68.0 and later.

-   **[BenefitDisbSettlement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_benefitdisbsettlement.md)**  


    Represents a junction between a benefit disbursement and a credit memo to track disbursements for invoice settlements and credit balance payouts. This object is available in API version 69.0 and later. 

-   **[BenefitPayment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_benefitpayment.md)**  


    Represents a junction between a benefit and a payment to track and allocate payments against financial benefits. This object is available in API version 69.0 and later.


-   **[CaseTeamMemberProgram](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-caseteammemberprogram.md)**  


    Represents mapping information between Case Team Member and Program. This object is available in API version 59.0 and later.

-   **[CompetencyRelatedObject](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-competencyrelatedobject.md)**  


    Represents a junction between competency and another object. This object is available in API version 64.0 and later.

-   **[ConstituentRole](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-constituentrole.md)**  


    Contains information about roles associated with the individual. This object is available in API version 57.0 and later.

-   **[ContactProfile](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-contactprofile.md)**  


    Represents information about an individual, such as their ethnicity, citizenship, birth place, race, and so on. This object is available in API version 57.0 and later.

-   **[CourseCreditTransferAppln](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-coursecredittransferappln.md)**  


    Represents the details of a course credit transfer application. This object is available in API version 65.0 and later.

-   **[CourseOfferingParticipant](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingparticipant.md)**  


    Represents information about a student's enrollment in a Course Offering. This object is available in API version 57.0 and later.

-   **[CourseOfrPtcpActvtyGrd](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofrptcpactvtygrd.md)**  


    https://gus.lightning.force.com/lightning/r/MDS_Entity__c/a7BEE000000QYE92AO/view This object is available in API version 65.0 and later.

-   **[CourseOfferingPtcpResult](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingptcpresult.md)**  


    Represents the outcome of a student's participation in a course. This object is available in API version 57.0 and later.

-   **[CourseOfrgRubricCriterion](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofrgrubriccriterion.md)**  


    Represents an activity rubric criterion for a course offering. This object is available in API version 65.0 and later.

-   **[CourseOfferingSchedule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingschedule.md)**  


    Represents information about the schedule defined for a Course Offering. This object is available in API version 57.0 and later.

-   **[CourseOfferingScheduleTmpl](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseofferingscheduletmpl.md)**  


    Represents a template that can be used to define a course schedule. This object is available in API version 57.0 and later.

-   **[EducationalCharacteristic](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educationalcharacteristic.md)**  


    Represents a characteristic about a student such as the student's major or student-athlete status. You can use educational characteristics to filter and search for data and customize the student experience. This object is available in API version 66.0 and later.

-   **[EducCharacteristicAssignment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharacteristicassignment.md)**  


    Represents the assignment of an educational characteristic to a student. Assignments are active for an academic interval such as an academic year or semester. This object is available in API version 66.0 and later.

-   **[EducCharacteristicType](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharacteristictype.md)**  


    Represents a category of educational characteristics such as major or campus. This object is available in API version 66.0 and later.

-   **[EducCharReqAssignment](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharreqassignment.md)**  


    Represents the assignment of an educational characteristic requirement to a learning or course offering. This object is available in API version 66.0 and later.

-   **[EducCharReqRelationship](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharreqrelationship.md)**  


    Represents the logic between multiple educational characteristics that defines an educational characteristic requirement. This object is available in API version 66.0 and later.

-   **[EducCharRequirement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educcharrequirement.md)**  


    Represents a definition of the educational characteristics that are needed to meet an educational requirement. This object is available in API version 66.0 and later.

-   **[EducationalInfoRequest](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educationalinforequest.md)**  


    Represents details about a request for information (RFI) raised by prospective students, parents, or counselors. This object is available in API version 57.0 and later.

-   **[EducInstitutionOffering](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educinstitutionoffering.md)**  


    Represents a junction between an institution's account and other objects, such as program, learning program, and academic term. This object is available in API version 64.0 and later.

-   **[EducInstSearchableProfile](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-educinstsearchableprofile.md)**  


    Represents information about an educational institution aggregated from other objects for Criteria-Based Search and Filter. This object is available in API version 64.0 and later.

-   **[ExternalLearning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-externallearning.md)**  


    Represents information that defines a training that is made available by an external provider as a course, program, or on-site experience, for a contact. This object is available in API version 65.0 and later.



-   **[IndividualApplicationTask](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-individualapplicationtask.md)**  


    Represents a task related to an application. This object is available in API version 59.0 and later.

-   **[IndividualApplicationTaskItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-individualapplicationtaskitem.md)**  


    Represents a junction between an Application Item and an Individual Application Task. This object is available in API version 62.0 and later.

-   **[InstitutionalAcademicLevel](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-institutionalacademiclevel.md)**  


    Represents an institution that offers an academic level, and the period when the institution offers that level. This object is available in API version 69.0 and later.

-   **[InvolvementGroup](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-involvementgroup.md)**  


    Represents an involvement group in an institution. This object is available in API version 64.0 and later.

-   **[InvolvementGroupMember](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-involvementgroupmember.md)**  


    Represents a member in an institution's involvement group. This object is available in API version 64.0 and later.

-   **[LearnerAchievement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerachievement.md)**  


    Represents information about a learner's accomplishment, such as a certification, degree, or course completion, and the grade earned during an academic period. This object is available in API version 68.0 and later.

-   **[LearnerAchievementMethod](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerachievementmethod.md)**  


    Represents the source or method used to grant a learner achievement, such as course participation, transfer credits, or activity completion. This object is available in API version 68.0 and later.

-   **[LearnerPathway](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerpathway.md)**  


    Represents the learner's planned path to completion of their enrolled learning programs. This object is available in API version 61.0 and later.

-   **[LearnerPathwayItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerpathwayitem.md)**  


    Represents a requirement with completion details in the Learner Pathway. This object is available in API version 61.0 and later.

-   **[LearnerProfile](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerprofile.md)**  


    Represents information about a learner's profile. This object is available in API version 63.0 and later.

-   **[LearnerProgram](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerprogram.md)**  


    Represents details of a Learning Program Plan that's created for a learner. This object is available in API version 57.0 and later.

-   **[LearnerProgramRequirement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerprogramrequirement.md)**  


    Represents details of the requirement that a learner is required to complete in their assigned Learning Program Plan.  This object is available in API version 57.0 and later.

-   **[LearnerProgramRqmtProgress](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learnerprogramrqmtprogress.md)**  


    Represents information about the progress of a requirement that a learner is required to complete as a part of the assigned program plan. This object is available in API version 57.0 and later.

-   **[Learning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learning.md)**  


    Represents information that defines a training that can be made available as a course, program, or on-site experience, for a contact.  This object is available in API version 57.0 and later.

-   **[LearningAchievement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningachievement.md)**  


    Represents information about the outcome of a learning activity.  This object is available in API version 57.0 and later.

-   **[LearningCourse](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningcourse.md)**  


    Represents information about a course that’s required in a learning framework.  This object is available in API version 57.0 and later.

-   **[LearningEquivalency](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningequivalency.md)**  


    Represents the details of the equivalency between external and internal learnings. This object is available in API version 65.0 and later.

-   **[LearningEquivalencyLearning](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningequivalencylearning.md)**  


    Represents a junction between a learning equivalency and a learning. Use this object to filter learning equivalencies by learning. This object is available in API version 66.0 and later.

-   **[LearningEqvAchvMapping](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningeqvachvmapping.md)**  


    Represents the mapping between a learning equivalency, internal achievement group, and external achievement group. This object is available in API version 65.0 and later.

-   **[LearningFoundationItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningfoundationitem.md)**  


    Represents information about the prerequisite, co-requisite, or the recommended learning that’s required for a learning outcome.  This object is available in API version 57.0 and later.

-   **[LearningOutcomeItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningoutcomeitem.md)**  


    Represents information about the mapping between the learnings and the related outcome.  This object is available in API version 57.0 and later.

-   **[LearningPathwayTemplate](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningpathwaytemplate.md)**  


    Represents a template that a learner can apply to create a planned learning path. This object is available in API version 61.0 and later.

-   **[LearningPathwayTemplateItem](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningpathwaytemplateitem.md)**  


    Represents a requirement with completion details in the Learning Pathway Template. This object is available in API version 61.0 and later.

-   **[LearningPathwayTmplPgmPlan](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningpathwaytmplpgmplan.md)**  


    Represents a junction between Learning Program Plan and Learning Pathway Template objects. This object is available in API version 61.0 and later.

-   **[LearningProgram](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogram.md)**  


    Represents information about one or more trainings in a program that’s required to obtain a credential.  This object is available in API version 57.0 and later.

-   **[LearningProgramPlan](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogramplan.md)**  


    Represents details of a plan that’s created to execute a Learning Program.  This object is available in API version 57.0 and later.

-   **[LearningProgramPlanRqmt](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningprogramplanrqmt.md)**  


    Represents information about the requirements of a learning outcome that’s included in the learning program plan.  This object is available in API version 57.0 and later.

-   **[LearningRule](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-learningrule.md)**  


    Represents a junction between the Learning and Rule (Expression Set) objects for an extensible rule on a learning. This object is available in API version 65.0 and later.

-   **[MentoringProfile](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-mentoringprofile.md)**  


    Represents information for a participant in a mentoring program. This object is available in API version 61.0 and later.

-   **[PartnershipAgreement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-partnershipagreement.md)**  


    Represents a formal, renewable agreement that defines and governs an institution’s relationship with an external organization, including the scope, duration, and expected outcomes of corporate, research, and workforce partnerships. This object is available in API version 67.0 and later.

-   **[PartnershipPersonPlacement](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-partnershippersonplacement.md)**  


    Represents an individual's verified placement or participation delivered through a Partnership Agreement, linked to a specific program, and partner organization, including on-campus, research, internship, and employment experiences. This object is available in API version 67.0 and later.

-   **[PersonAcademicCredential](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personacademiccredential.md)**  


    Represents an Academic Credential that a person has earned. This object is available in API version 59.0 and later.

-   **[PersonAffinity](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personaffinity.md)**  


    Represents the affinity of a person. This object is available in API version 64.0 and later.

-   **[PersonDisability](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-persondisability.md)**  


    Represents information about a person's disability. This object is available in API version 57.0 and later.

-   **[PersonPublicProfile](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personpublicprofile.md)**  


    Represents information about a user that’s shown on their public profile. This object is available in API version 59.0 and later.

-   **[PersonPublicProfilePrefSet](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-personpublicprofileprefset.md)**  


    Represents the user’s preferences for which data is included in their directory entry, as well as if they show up at all. This object is available in API version 59.0 and later.

-   **[PersonTrait](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-persontrait.md)**  


    Represents the traits of a person. This object is available in API version 64.0 and later.

-   **[PetitionableOutcome](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petitionableoutcome.md)**  


    Represents information about the outcome of a petition. This object is available in API version 69.0 and later. 

-   **[PetitionDecision](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petitiondecision.md)**  

    Represents an independently evaluated decision for a petition managed through a case. Captures the petition type, petition source, eligibility, approval outcome, and resulting business record. A case can have multiple petition decision records when different aspects of the same petition are evaluated separately. This object is available in API version 69.0 and later.

-   **[PetitionType](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petitiontype.md)**  

    Represents information about a petition. This object is available in API version 69.0 and later. 

-   **[PetnTypePetitionableOtcm](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce_api_objects_petntypepetitionableotcm.md)**  

    Represents junction between Petition Type and Petitionable Outcome. This object is available in API version 69.0 and later. 
    
-   **[PriceBookAcademicInterval](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-pricebookacademicinterval.md)**  


    Represents a junction between a price book and an academic interval such as an academic term. This object is available in API version 66.0 and later.

-   **[PriorLearningEvaluation](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-priorlearningevaluation.md)**  


    Represents the evaluation of a learner's prior learning that can be used for a transfer. This object is available in API version 66.0 and later.

-   **[ProgramTermApplnTimeline](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-programtermapplntimeline.md)**  


    Represents a junction between Academic Term, Application Timeline, and Learning Program objects. This object is available in API version 57.0 and later.

-   **[PulseCheck](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-pulsecheck.md)**  


    Represents the wellbeing of a learner based on a primary metric or criteria at a specific date and time. This object is available in API version 62.0 and later.

-   **[PulseCheckTemplate](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-pulsechecktemplate.md)**  


    Represents a common template used to create Pulse Check records. This object is available in API version 62.0 and later.

-   **[ProviderOffering](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-provideroffering.md)**  


    Represents people or organizations associated with providing benefits to program participants. This object is available in API version 60.0 and later.

-   **[RgltyCodeRegClauseVer](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-rgltycoderegclausever.md)**  


    Represents a junction between Regulatory Code and Regulation Clause Version objects. This object is available in API version 63.0 and later.

-   **[RgltyCodeViolRegClVer](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-rgltycodeviolregclver.md)**  


    Represents a junction between Regulatory Code Violation and Regulation Clause Version objects. This object is available in API version 63.0 and later.

-   **[SuccessTeam](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-successteam.md)**  


    Records details about a success team in Salesforce Scheduler. This object is available in API version 57.0 and later.

-   **[WatchlistedLearner](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-watchlistedlearner.md)**  


    Represents information for a learner that needs to be monitored for support. This object is available in API version 62.0 and later.

-   **[WorkTypeGroupRole](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-worktypegrouprole.md)**  


    Represents a grouping of work types by roles, used to categorize types of appointments available in Salesforce Scheduler. This object is available in API version 57.0 and later.


