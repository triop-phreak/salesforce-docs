---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37ada26cef8bc434e81eb099db5097bdb8e6f4a29f1c48de938cab129b6bec25
title: New and Changed Objects in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_edu_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_new_and_changed_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d961b2e3f10e5e780ffb52271dd814a672716326a7d382c923404920ce48d679
description: Do more with the new and updated Education objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Education

Do more with the new and updated Education objects.

## New Objects

Represent the details about delegation of data access to specific information

Use the new DelegateAccessDef object.

Represent a collection of user-specific objects that are shared with a user who has delegated access

Use the new DelegateAccessDataSet object.

Represent an element within a collection of user-specific objects that are shared with a user who has delegated access

Use the new DelegateAccsDataSetObj object.

Represent a request submitted by a user to delegate access to and permit actions on specific information

Use the new AccessDelegationRequest object.

Represents information about a learner's accomplishment, such as a certification, degree, or course completion, and the grade earned during an academic period

Use the new LearnerAchievement object.

Represent the source or method used to grant a learner achievement, such as course participation, transfer credits, or activity completion

Use the new LearnerAchievementMethod object.

Represent a single attendance-taking occurrence

Use the new AttendanceRecording object.

Represent a contact's attendance status

Use the new AttendanceEntry object.

Represent the rules that define how attendance is captured, interpreted, and determined in an institution's academic environment

Use the new AttendancePolicy object.

Represent the type of system or method that captures the raw attendance signal

Use the new AttendanceSourceType object.

Represent a raw attendance signal that's captured by a system, device, or user action before it's resolved into a final attendance outcome

Use the new AttendanceSourceData object.

Represent the junction between an attendance policy and an attendance source type

Use the new AttendancePolicySourceType object.

Represent an institution-defined, centralized role that consolidates various locally defined role picklist values into a shared identity for data access management

Use the new AcademicRole object.

Represent a mapping between a locally defined role value and a standard academic role

Use the new AcademicRoleMapping object.

Represent the access level that an academic role has for a specific object

Use the new AcademicRoleObjectAccess object.

Represent an immutable log entry that tracks when a user's access to course-related data is granted or revoked

Use the new AcademicAccessLog object.

Represent the translation of a stage of an application

Use the new ApplicationStageDefExt object.

Represents a recruiting goal for an academic term, capturing the target number of prospects, applicants, admits, or enrollees for a given target type and scope

Use the new AcademicTarget object.

Represent how each attendance code is classified and factors into attendance calculations

Use the new IsExcusedAbsence, IsCountedTowardAbsence, IsCountedTowardTardy, IsCountedTowardAttendanceRate, IsEarlyDeparture, IsRemote, DisplayOrder, and ScopeType fields on the existing CodeSet object.

Represent the attendance policy that's associated with the course offering

Use the AttendancePolicyId field on the existing CourseOffering object.

Represent the attendance policy that's associated with the learning program

Use the AttendancePolicyId field on the existing LearningProgram object.

Represent the attendance policy that's associated with the learning course

Use the AttendancePolicyId field on the existing LearningCourse object.

Represent the changes made to a course version and its current status

Use the new ChangeDescription and Status fields on the existing LearningCourse object.