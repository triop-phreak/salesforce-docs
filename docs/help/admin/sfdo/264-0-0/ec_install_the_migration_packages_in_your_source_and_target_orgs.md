---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7573138b3bf5e7f64a9cef96daf9bd00c0b8121f9b5feca8024a14806e36c491
title: Install the Migration Packages in Your Source and Target Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_install_the_migration_packages_in_your_source_and_target_orgs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_install_the_migration_packages_in_your_source_and_target_orgs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e3e6e30abd11e11e4e620dcdb97f5f11c265c1fcb499c5a1381fc38af031ae90
description: Install the unmanaged packages in the source org from where your data is to be migrated.
products:
  - Education
release: "264"
---
# Install the Migration Packages in Your Source and Target Orgs

Install the unmanaged packages in the source org from where your data is to be migrated.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_important.png)

Important BY INSTALLING SFDC MIGRATION PACKAGE, YOU AGREE TO ITS LICENSE AND ALL DISCLAIMERS, STATED IN THE [ANNEXURE](https://help.salesforce.com/s/articleView?id=sfdo.ec_annexure.htm&release=264.0.0&type=5 "Review the terms and conditions of the license required for the use of Education Cloud's Data Migration Kit.") OF THIS DOCUMENT.

1. Install [EDA Migration Apex Classes Setup](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000PJhJ) to deploy the Apex classes and custom shadow objects in your source org.
    1. Access the package URL and log in with your source org credentials.
    2. Click **Install for All Users**, and then click **Install**.
    3. Click **Done** when prompted. You are notified by email when the installation is complete.
2. Verify that the package is installed.
    1. From Setup, in the Quick Find box, enter Installed Packages, and then select **Installed Packages**.
    2. Find the package name in the list to confirm that it’s installed.
3. Verify that the Apex classes and custom shadow objects are available in your source org.
4. If you don't have edit access to the custom fields created in step 1, provide access:
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click **System Administrator**.
    3. Under Apps, click **Object Settings**.
    4. Click **SSH\_Shadow\_Alerts**, and then click **Edit**.
    5. Under Field Permissions, turn on read and edit access for all fields, and then save your changes.
    6. Similarly, provide edit access to these Education Data Architecture (EDA) objects:
        
        | EDA Custom Object Name | EDA Custom Object API Name |
        | --- | --- |
        | Shadow Task | Shadow\_Task\_\_c |
        | Shadow Event | Shadow\_Event\_\_c |
5. Similarly, provide access to the Analytics Cloud Integration User profile.
6. Install [EDA Migration Shadow Objects](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000PJhT) to deploy record types, custom fields, shadow objects, Apex classes, static resource (SDL) files, and Visualforce pages for the guided flow in your target (Education Cloud) org.
7. Verify that the package is installed.
8. If you don't have edit access to all the fields these custom fields created in step 6, provide access.
    
    | EDA Object Name | EDA Object API Name | Custom Field |
    | --- | --- | --- |
    | Learning | Learning | Account\_Legacy\_ID\_\_c |
    | Learning Outcome Item | LearningOutcomeItem | Account\_Legacy\_ID\_\_c |
    | Learning Achievement | LearningAchievement | Account\_Legacy\_Id\_\_c |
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
    | Course Offering | CourseOffering | courseOffering\_legacy\_Id\_\_c |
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
    | Learning Program | LearningProgram | ProgramEnrollment\_Legacy\_Id\_\_c |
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
    | Account | Account | Account\_Legacy\_Id\_\_c |
    | Case | Case | Case\_Legacy\_Id\_\_c |
    | Contact | Contact | Contact\_Legacy\_Id\_\_c |
    | Lead | Lead | Lead\_Legacy\_ID\_\_c |
    | Opportunity | Opportunity | Opportunity\_Legacy\_Id\_\_c |
    | User | User | User\_Legacy\_Id\_\_c |
    | Service Appointment | ServiceAppointment | ServiceResource\_Id\_\_c |
9. Similarly, provide access to the Analytics Cloud Integration User profile.
10. If you don't have edit access to all the fields of these objects, provide access.
    
    | Object Name | Object API Name |
    | --- | --- |
    | EDA Shadow Account\_V1 | EDA\_Shadow\_Account\_V1\_\_c |
    | EDA Shadow Contact | EDA\_Shadow\_Contact\_\_c |
    | EDA Shadow User | EDA\_Shadow\_User\_\_c |
    | EDA Shadow Opportunity | EDA\_Shadow\_Opportunity\_\_c |
    | EDA Shadow Case | EDA\_Shadow\_Case\_\_c |
    | EDA Shadow Lead | EDA\_Shadow\_Lead\_\_c |
    | EDA Shadow UserRole | EDA\_Shadow\_UserRole\_\_c |
    | EDA Shadow RecordType | EDA\_Shadow\_RecordType\_\_c |
    | EDA Shadow Relationship | EDA\_Shadow\_hed\_Relationship\_\_c |
    | EDA Shadow ContactLanguage | EDA\_Shadow\_hed\_Contact\_Language\_\_c |
    | EDA Shadow EducationHistory | EDA\_Shadow\_hed\_EducationHistory\_\_c |
    | EDA Shadow NPSP Affiliation | EDA\_Shadow\_hed\_Affiliation\_\_c |
    | EDA Shadow Facility | EDA\_Shadow\_hed\_Facility\_\_c |
    | EDA Shadow Term | EDA\_Shadow\_hed\_Term\_\_c |
    | EDA\_Shadow\_Course | EDA\_Shadow\_hed\_Course\_\_c |
    | EDA Shadow CourseOffering | EDA\_Shadow\_hed\_CourseOffering\_\_c |
    | EDA Shadow program plan | EDA\_Shadow\_program\_plan\_\_c |
    | EDA Shadow Course Offering Schedule | EDA\_Shadow\_hed\_Course\_Offering\_Schedule\_\_c |
    | EDA Shadow Plan Requirement | EDA\_Shadow\_Plan\_Requirement\_\_c |
    | EDA Shadow ProgramEnrollment | EDA\_Shadow\_hed\_Program\_Enrollment\_\_c |
    | EDA Shadow CourseConnection | EDA\_Shadow\_hed\_Course\_Enrollment\_\_c |
    | EDA Shadow Term Grade | EDA\_Shadow\_hed\_Term\_Grade\_\_c |
    | SSH\_Shadow\_Alert | SSH\_Shadow\_sfal\_Alert\_\_c |
    | SSH\_Shadow\_Success\_Plan\_Template | SSH\_Shadow\_sfal\_SuccessPlanTemplate\_\_c |
    | SSH Shadow SuccessPlan | SSH\_Shadow\_sfal\_SuccessPlan\_\_c |
    | AC Shadow Application | AC\_Shadow\_hed\_Application\_\_c |
    | AC Shadow Test | AC\_Shadow\_hed\_Test\_\_c |
    | AC Shadow TestScore | AC\_Shadow\_hed\_Test\_Score\_\_c |
    | AC\_Shadow\_ApplicationReview | AC\_Shadow\_randa\_Application\_Review\_\_c |
    | SSH Shadow Topic | SSH\_Shadow\_sfal\_Topic\_\_c |
    | SSH Shadow Appointment | SSH\_Shadow\_sfal\_Appointment\_\_c |
    | SSH Shadow Appointment Attendee | SSH\_Shadow\_sfal\_AppointmentAttendee\_\_c |
    | SSH Shadow Role Topic Setting | SSH\_Shadow\_sfal\_RoleTopicSetting\_\_c |
    | SSH\_Shadow\_Appointment Location | SSH\_Shadow\_sfal\_AppointmentLocation\_\_c |
    | Shadow Event | Shadow\_Event\_\_c |
    | Shadow Task | Shadow\_Task\_\_c |
    | EDA Shadow Business Hours | EDA\_Shadow\_Business\_Hours\_\_c |
11. Similarly, provide access to the Analytics Cloud Integration User profile.
12. Install [Org to Org - EDA Migration DPE Definitions](https://login.salesforce.com/packaging/installPackage.apexp?p0=04t4U000000PJhx) to deploy the Data Processing Engine definitions in your target (Education Cloud) org, and verify the installation.

SEE ALSO:

- [Data Migration to Education Cloud in a New Org](https://help.salesforce.com/s/articleView?id=sfdo.ec_data_migration_to_education_cloud_in_a_new_org.htm&release=264.0.0&type=5 "Use the Data Processing Engine to migrate your data to the Education Cloud data model in a new org.")