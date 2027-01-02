---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63dacfcfce96a545097f3de5991d4ab117039a68c2f5be87e3fb5267bd069b99
title: CourseOffering
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/sforce-api-objects-courseoffering.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/sforce-api-objects-courseoffering.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d1eff33ee4aaffe59b1dc748ab09b2fac2d299a451473445fc66949427967ac3
products:
  - Education
---

# CourseOffering

Represents an instance of a training course with location and date details of training courses. This object is available in API version 57.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### AcademicSessionId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Academic Session associated with the Course Offering.

    This field is a relationship field.

-   **Relationship Name**: AcademicSession
-   **Relationship Type**: Lookup
-   **Refers To**: AcademicSession

### AttendancePolicyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The attendance policy associated with the Course Offering.

    This field is a relationship field.

-   **Relationship Name**: AttendancePolicy
-   **Relationship Type**: Lookup
-   **Refers To**: AttendancePolicy

### AvailabilityStatus

-   **Type**: picklist
-   **Properties**: Filter, Group, Nillable, Restricted picklist, Sort
-   **Description**: Specifies whether seats are available in a course offering or on its waitlist for an eligible student.
-   **Possible values**:

    -   `Closed`
    -   `Open`
    -   `Waitlist Only`

### EnrolleeCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The current number of enrollees in the Course Offering.

### EnrollmentCapacity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of students that are allowed to enroll for the Course Offering.

### IsActive

-   **Type**: boolean
-   **Properties**: Create, Defaulted on create, Filter, Group, Sort, Update
-   **Description**: Indicates whether the Course Offering is active (true) or not (false).
-   **Default value**: `false`

### IsWaitlistActive

-   **Type**: boolean
-   **Properties**: Defaulted on create, Filter, Group, Sort
-   **Description**: Indicates whether the course offering has an active waitlist (true) or not (false).

    This field is a calculated field.

-   **Default value**: `false`

### LearningCourseId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Learning Course record associated with the Course Offering.

    This field is a relationship field.

-   **Relationship Name**: LearningCourse
-   **Relationship Type**: Lookup
-   **Refers To**: LearningCourse

### PrimaryFacultyId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The Contact associated with the Course Offering as lead instructor.

    This field is a relationship field.

-   **Relationship Name**: PrimaryFaculty
-   **Relationship Type**: Lookup
-   **Refers To**: Contact

### SectionNumber

-   **Type**: string
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: Differentiates a Course Offering from other sections in an academic term.

### WaitlistCapacity

-   **Type**: int
-   **Properties**: Create, Filter, Group, Nillable, Sort, Update
-   **Description**: The maximum number of students that can be waitlisted for the Course Offering.

### WaitlistCount

-   **Type**: int
-   **Properties**: Filter, Group, Nillable, Sort
-   **Description**: The current number of people on the waitlist for the Course Offering.

### WaitlistStatus

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: Specifies the status of the waitlist associated with the course offering.
-   **Possible values**:

    -   `Canceled`
    -   `Inactive`
    -   `Open`
    -   `Processing Only`
    -   `Processing Paused`

For more information, see [CourseOffering in Public Sector Solutions](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_api_objects_courseoffering.htm).

