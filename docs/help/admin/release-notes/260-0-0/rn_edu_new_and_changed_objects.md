---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c20be411e36f0c4187d898b46768cd0bd15f1f81870ac49603d6410695b4da5d
title: New and Changed Objects in Agentforce Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_edu_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_new_and_changed_objects.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03c411ddcb159966c56b379178c4f4bd327564fe586a3804860c70e294a51c6f
description: Do more with the new and updated Education objects.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New and Changed Objects in Agentforce Education

Do more with the new and updated Education objects.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Education Cloud is now Agentforce Education. You may see references to Education Cloud in our application and documentation.

**Represent a junction between an academic interval, such as an academic term, and an order**

Use the new AcademicOrder object.

**Represent a characteristic about a student such as the student's major or student-athlete status**

Use the new EducationalCharacteristic object.

**Represent the assignment of an educational characteristic to a student. Assignments are active for an academic interval such as an academic year or semester**

Use the new EducCharacteristicAssignment object.

**Represent a category of educational characteristics such as major or campus**

Use the new EducCharacteristicType object.

**Represent the assignment of an educational characteristic requirement to a learning or course offering**

Use the new EducCharReqAssignment object.

**Represent the logic between multiple educational characteristics that defines an educational characteristic requirement**

Use the new EducCharReqRelationship object.

**Represent a definition of the educational characteristics that are needed to meet an educational requirement**

Use the new EducCharRequirement object.

**Represent the configuration for Course Waitlists**

Use the new CourseWaitlistConfig object.

**Represent a junction between a price book and an academic interval such as an academic term**

Use the new PriceBookAcademicInterval object.

**Represent the evaluation of a learner's prior learning that can be used for a transfer**

Use the new PriorLearningEvaluation object.

**Represent more details of a course credit transfer application**

Use the new `IndividualApplication`, `IsLearningInProgress`, `CreditType`, `IsForEstimation`, `LearningStartDate`, `LearningEndDate`, and `PriorLearningEval`fields on the existing CourseCreditTransferAppln object.

Represent waitlist status of a course offering

Use the new `WaitlistStatus` and `IsWaitlistActive` fields on the existing CourseOffering object.

Represent the status and information of a course offering participant on the waitlist

Use the new `AddedToWaitlist`, `WaitlistScore`, `EnrollmentOfferExpiration`, and `EnrollmentOfferDeclined` fields and new picklist values on the `ParticipationStatus` field on the existing CourseOfferingParticipant object.

Represent the junction between a Donor Gift Concept and an Opportunity

Use the new DonorGiftConceptOpportunity object.

Represent a junction between a learning equivalency and a learning

Use the new LearningEquivalencyLearning object.

Represent a checklist item for a file documentation upload

Use the new DocumentChecklistItem object.

Represent the application for which the decision is announced. This field is a polymorphic relationship field.

Use the `ApplicationId` field on the ApplicationDecision object.