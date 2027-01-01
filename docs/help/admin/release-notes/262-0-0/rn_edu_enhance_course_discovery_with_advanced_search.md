---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa038542c2fb711355b41f1af2bd216de5bee0d2ec6b635044d240c1c57ee52d
title: Enhance Course Discovery with Advanced Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_enhance_course_discovery_with_advanced_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_enhance_course_discovery_with_advanced_search.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2bb1c54068d60eefae339d52a561ee634e532678741c7aeaadb9cd755247a49
description: Support students in conducting intuitive, targeted searches to identify courses and sections that fit their schedules and academic needs. Configure multiple search criteria simultaneously, including meeting days and section or waitlist availability, to show only matching results. Students can narrow down options and register for the right courses efficiently.
products:
  - Cross Cloud
release: "262"
---
# Enhance Course Discovery with Advanced Search

Support students in conducting intuitive, targeted searches to identify courses and sections that fit their schedules and academic needs. Configure multiple search criteria simultaneously, including meeting days and section or waitlist availability, to show only matching results. Students can narrow down options and register for the right courses efficiently.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where the Education Cloud license is enabled.

**Who:**

- Users with the Education Cloud Full Access permission set can turn on Advanced Academic Operations and assign permission sets to student users.
- Users with the Education Cloud Advanced Academic Operations Admin Access permission set can edit relevant objects.
- Users with the Education Cloud for Experience Cloud permission set and unauthenticated guest users can search for courses on the Experience Cloud site.
- Users with the Education Cloud Advanced Academic Operations for Experience Cloud Access and the Education Cloud for Experience Cloud permission sets, and the Access Education Cloud Advanced Academic Operations for Experience Cloud Users user permission can register for courses on the Experience Cloud site.

**How:** The Summer '26 release includes a new Availability Status field on the Course Offering object to improve search accuracy. Populate this field on your existing records by Winter '27 to avoid inaccurate statuses or registration errors. This record update makes sure that Advanced Search returns accurate results for course offerings created before the Summer '26 release.

#### See Also

- [_Salesforce Help_: Set Up Advanced Search (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_advanced_search.htm&language=en_US)
- [_Salesforce Help_: Enable Advanced Academic Operations in Your Org (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_advanced_academic_operations.htm&language=en_US)
- [_Salesforce Help_: New and Changed Objects in Agentforce Education (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=release-notes.rn_new_and_changed_objects_in_education.htm&release=262.0.0&type=5 "Do more with the new and updated Education objects.")