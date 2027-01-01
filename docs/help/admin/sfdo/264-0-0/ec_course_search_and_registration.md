---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4282ebef0ff1e0f53db89f6fae1f8fc488272ef79da82a4ab9e1fd6e4c9214fa
title: Course Search and Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_course_search_and_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_course_search_and_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aee33fddd3d27bc269375f030192247855d7164e7745202838e60de29b415d94
description: Provide students with a simplified way to find and enroll in courses. Students search for courses and view details of course sections on a search results page. Students with the right permissions can add courses from the search results directly to a cart. They can review course availability and their own eligibility, and register for courses from the cart.
products:
  - Education
release: "264"
---
# Course Search and Registration

Provide students with a simplified way to find and enroll in courses. Students search for courses and view details of course sections on a search results page. Students with the right permissions can add courses from the search results directly to a cart. They can review course availability and their own eligibility, and register for courses from the cart.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Course Search is available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Course Registration is available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud and Education Cloud Advanced Academic Operations for Experience Cloud add-on</td></tr></tbody></table>

From the course schedule search page (1), a student can add sections to the cart. In the cart, the student can view details of each added section, including section information, meeting times, instructor name, and the current enrollment number (2). The student can also remove selections from the cart.

![The Course Search and Registration page, showing a list of available courses and a selection of sections added to the cart.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/course_search_and_registration.png)

During the registration process, Education Cloud verifies whether the sections added to the cart are available, whether there are scheduling conflicts, and whether the student is eligible for each course. When their registration window opens, the student can submit their final selections for registration from the cart directly.

The student can see details of their registered sections in their academic records on the student portal. They can unenroll from a course section by removing it from their schedule, and easily manage and track their course enrollment.

After the student completes their registration, Education Cloud creates an enrollment record that's automatically updated whenever the student updates their enrollment details, making sure that enrollment data is accurate, up-to-date, and without duplicates.

## Course Registration Considerations

- Course Registration automatically blocks students who have active holds from registering for courses. To make sure that Course Registration finds holds with the right restrictions, see [Create Records for Restrictions in Prepare the Data for Holds](https://help.salesforce.com/s/articleView?id=sfdo.ec_prepare_data_for_holds.htm&release=264.0.0&type=5).
- If there are holds on a student, or if a student is missing a prerequisite or corequisite for a course, Education Cloud keeps the affected course sections in the cart but prevents the student from enrolling in them.
- Your custom validation rules, record-triggered flows, or Apex rules on course offerings can prevent students from enrolling in courses. The error messages for the enrollment errors caused by these rules sometimes don’t specify the reasons for the error.
- Course Registration automatically checks for scheduling conflicts in the registration cart. A student receives alerts if there are time conflicts among their selected sections and waitlists in the cart, enrolled sections, and waitlists on their schedule. Automatic time conflict warnings don’t prevent the student from registering for overlapping sections.
- If you turn on time conflict enforcement, Course Registration blocks registration for overlapping sections. Time conflict enforcement is optional and reversible. See [Enforce Time Conflict Validation for Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_enforce_time_conflicts_for_registration.htm&release=264.0.0&type=5 "Prevent students from registering for overlapping course sections by turning on time conflict enforcement.").

SEE ALSO

- [Set Up Course Search](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_search.htm&release=264.0.0&type=5 "To make upcoming and past courses and section details easily searchable on your Experience Cloud site, configure Course Search.")
- [Set Up Course Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_course_registration.htm&release=264.0.0&type=5 "To streamline students' course registration on your Experience Cloud site, turn on Advanced Academic Operations and assign the appropriate permission sets.")