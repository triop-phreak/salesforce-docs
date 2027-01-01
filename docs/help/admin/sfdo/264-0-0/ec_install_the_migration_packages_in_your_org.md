---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1bd4dfca7a362a51ce35e1283bda9d96faa6fa0ee9e65712cb76685ba4b196b
title: Install the Migration Packages in Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_install_the_migration_packages_in_your_org.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_install_the_migration_packages_in_your_org.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08baa01771d62633ceb9084d3b2887a73d68afb3d91d3bf7f237459c7440ea77
description: Install the unmanaged packages in the org where the migration is to be performed.
products:
  - Education
release: "264"
---
# Install the Migration Packages in Your Org

Install the unmanaged packages in the org where the migration is to be performed.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important BY INSTALLING SFDC MIGRATION PACKAGE, YOU AGREE TO ITS LICENSE AND ALL DISCLAIMERS, STATED IN THE [ANNEXURE](https://help.salesforce.com/s/articleView?id=sfdo.ec_annexure.htm&release=264.0.0&type=5 "Review the terms and conditions of the license required for the use of Education Cloud's Data Migration Kit.") OF THIS DOCUMENT.

1. Install the [EDA Migration Setup](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t6O0000011bm7) package required to deploy the custom fields and Visualforce pages for the guided flow.
    1. Access the package URL and log in with your org credentials.
    2. Click **Install for All Users**, and then click **Install**.
    3. Click **Done** when prompted. You are notified by email when the installation is complete.
2. Verify that the package is installed.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Find the package name in the list to confirm that it’s installed.
3. If you don't have edit access to the custom fields created in step 1, provide access:
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **System Administrator**.
    3. Under Apps, click **Object Settings**.
    4. Click **Learning**, and then click **Edit**.
    5. Under Field Permissions, turn on read and edit access for Account\_Legacy\_ID\_\_c, and then save your changes.
    6. Similarly, provide access for these custom fields:
        
        | Object Name | Object API Name | Custom Field |
        | --- | --- | --- |
        | Learning | Learning | Account\_Legacy\_ID\_\_c |
        | Learning Outcome Item | LearningOutcomeItem | Account\_Legacy\_ID\_\_c |
        | Learning Achievement | LearningAchievement | Account\_Legacy\_ID\_\_c |
        | Learning Program | LearningProgram | Account\_Legacy\_ID\_\_c |
        | Account Contact Relationship | AccountContactRelation | AffiliationLegacyid\_\_c |
        | Record Alert | RecordAlert | Alert\_Legacy\_ID\_\_c |
        | Application Timeline | ApplicationTimeline | Application\_legacyId\_\_c |
        | Individual Application | IndividualApplication | Application\_legacyId\_\_c |
        | Program Term Application Timeline | ProgramTermApplnTimeline | Application\_legacyId\_\_c |
        | Application Review | ApplicationReview | ApplicationReview\_legacyId\_\_c |
        | Service Territory Member | ServiceTerritoryMember | Appointment\_Attendee\_Legacy\_Id\_\_c |
        | Service Appointment | ServiceAppointment | Appointment\_Attendee\_Legacy\_Id\_\_c |
        | Assigned Resource | AssignedResource | Appointment\_Legacy\_Id\_\_c |
        | Service Appointment | ServiceAppointment | Appointment\_Legacy\_Id\_\_c |
        | Service Resource | ServiceResource | Attendee\_Legacy\_\_c |
        | Contact Profile | ContactProfile | Contact\_Legacy\_ID\_\_c |
        | Person Language | PersonLanguage | ContactLang\_Legacy\_id\_c\_\_c |
        | Learning Course | LearningCourse | Course\_LearningCourse\_Legacy\_ID\_\_c |
        | Learning Achievement | LearningAchievement | Course\_Legacy\_Id\_\_c |
        | Learning Outcome Item | LearningOutcomeItem | Course\_Legacy\_ID\_\_c |
        | Learning | Learning | Course\_Legacy\_Id\_\_c |
        | Course Offering Participant | CourseOfferingParticipant | CourseConnection\_Legacy\_ID\_\_c |
        | Course Offering Participant Result | CourseOfferingPtcpResult | CourseConnection\_Legacy\_Id\_\_c |
        | Course Offering | CourseOffering | CourseOffering\_legacy\_Id\_\_c |
        | Course Offering Schedule | CourseOfferingSchedule | CourseOfferingSchedule\_LegacyId\_\_c |
        | Person Education | PersonEducation | Education\_History\_Legacy\_Status\_\_c |
        | Person Education | PersonEducation | Education\_History\_Legacy\_V\_Status\_\_c |
        | Person Education | PersonEducation | EducationHistory\_Legacy\_Id\_\_c |
        | Location | Location | Facility\_Legacy\_Id\_\_c |
        | Learning Achievement | LearningAchievement | Learning\_Legacy\_Id\_\_c |
        | Examination | Examination | Legacy\_Test\_Type\_\_c |
        | Contact Profile | ContactProfile | MilitaryBackground\_Legacy\_\_c |
        | Learning Program Plan Requirement | LearningProgramPlanRqmt | Plan\_Req\_Legacy\_Id\_\_c |
        | Learning Program Plan | LearningProgramPlan | Program\_Plan\_Legacy\_ID\_\_c |
        | Learner Program | LearnerProgram | ProgramEnrollment\_Legacy\_Id\_\_c |
        | Contact Contact Relationship | ContactContactRelation | Relationship\_Legacy\_Id\_\_c |
        | Party Role Relationship | PartyRoleRelation | Relationship\_Legacy\_Id\_\_c |
        | Work Type Group Role | WorkTypeGroupRole | RoleTopicSetting\_legacy\_Id\_\_c |
        | Care Plan Template | CarePlanTemplate | Success\_Plan\_Legacy\_Id\_\_c |
        | Care Plan | CarePlan | SuccessPlan\_Legacy\_Id\_\_c |
        | Case Participant | CaseParticipant | SuccessPlan\_Legacy\_Id\_\_c |
        | Academic Session | AcademicSession | Term\_Legacy\_Id\_\_c |
        | Academic Term | AcademicTerm | Term\_Legacy\_Id\_\_c |
        | Academic Term Enrollment | AcademicTermEnrollment | Term\_Legacy\_Id\_\_c |
        | Academic Year | AcademicYear | Term\_Legacy\_Id\_\_c |
        | Course Offering Participant Result | CourseOfferingPtcpResult | TermGrade\_Legacy\_Id\_\_c |
        | Person Examination | PersonExamination | Test\_Legacy\_Id\_\_c |
        | Work Type Group | WorkTypeGroup | Topic\_Legacy\_Id\_\_c |
4. Similarly, provide access to the Analytics Cloud Integration User profile.
5. Similarly, depending on your data migration scenario, deploy the Data Processing Engine definitions using the applicable package.

SEE ALSO:

- [Data Migration to Education Cloud Within Your Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_migration_to_education_cloud_within_your_org.htm&release=264.0.0&type=5 "Use the Data Processing Engine to migrate your data to the Education Cloud data model within your org.")