---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72763165d078d65a1143bae04da1263c86777689c4bf5ddf947868b7488d6553
title: New and Changed Objects in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_rn_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_rn_new_and_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e436571f8671eac18ee048e2e930d1883dbcd166fafa4bcf8bb44f4108f4a286
description: Do more with the new and updated Education Cloud objects.
products:
  - Education
release: "264"
---
# New and Changed Objects in Education Cloud

Do more with the new and updated Education Cloud objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-sfdo_release_notes_238_246-264-0-0-production-enus/091a5a7b-c926-4b19-9c99-9d95a1df8562/images/icon_note.png)

Note

This release is in preview. Features described in this document don't become generally available until the latest general availability date that Salesforce announces for this release. Before then, and where features are noted as beta, pilot, or developer preview, we can't guarantee general availability within any particular time frame or at all. Make your purchase decisions only on the basis of generally available products and features. Linked documentation might not include the new features or the links in these release notes might not work yet.

Record the mapping details between a learning achievement type and a learning achievement record type

Use the new LearningAchievementConfig object.

Specify the minimum numeric grade for learning program plan requirement

Use the new MinimumNumericGrade field on the existing LearningProgramPlanRqmt object.

Specify the category for a learning program plan requirement

Use the new Category field on the existing LearningProgramPlanRqmt object.

Specify the minimum numeric grade for a learning outcome item

Use the new MinimumNumericGrade field on the existing LearningOutcomeItem object.

Specify the category for a learning outcome item

Use the new Category field on the existing LearningOutcomeItem object.

Specify the minimum numeric grade for a learning foundation item

Use the new MinimumNumericGrade field on the existing LearningFoundationItem object.

Specify the category for a learning foundation item

Use the new Category field on the existing LearningFoundationItem object.

Relate a support program with a success team

Use the new SuccessTeam field on the existing Program object.

Relate a support program with an Omni Process

Use the new OmniProcess field on the existing Program object.

Specify whether a support program appears on the learner portal

Use the new ShouldShowOnLearnerPortal field on the existing Program object.

Relate a service appointment with a benefit disbursement

Use the new BenefitDisbursement field on the existing ServiceAppointment object.

Specify the description for a learning course

Use the new Description field in the existing LearningCourse object.

Specify the description for a learning program

Use the new Description field on the existing LearningProgram object.

Specify the mapping details for a case team member and a support program

Use the new CaseTeamMemberProgram object.

Relate a benefit disbursement with a service appointment

Use the new ServiceAppointment field on the existing BenefitDisbursement object.

Record a learner's cumulative grade point average (GPA) for an academic term enrollment

Use the new CumulativeGradePointAverage field on the existing AcademicTermEnrollment object.

Record a learner's term grade point average (GPA) for an academic term enrollment

Use the new TermGradePointAverage field on the existing AcademicTermEnrollment object.

Create tasks for an individual application

Use the new IndividualApplicationTask object.

Specify the association between an application stage and application section

Use the new ApplicationStageSection object.

Record the tasks required to capture application data for an individual application

Use the new ApplicationStageDefinition object.

Record the sections of an individual application

Use the new ApplicationSectionDefinition object.

Record a credential that can be earned by learners

Use the new AcademicCredential object.

Record a learner's earned academic credential

Use the new PersonAcademicCredential object.

See information about a user that's shown on their public profile.

Use the new PersonPublicProfile object.

See a user's preferences for which data is included in their directory entry

Use the new PersonPublicProfilePrefSet object.

Record the location that's associated with a contact

Use the new Location field on the existing ContactProfile object.

Record a website that's associated with a contact

Use the new Website field on the existing ContactProfile object.