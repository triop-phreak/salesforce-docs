---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c31321c9aa63c548e1bbf3aadd74a752e697119fd42ce48cd9509f55c989fa5b
title: Show Application Deadlines with Date and Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_show_application_deadlines_with_date_and_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_show_application_deadlines_with_date_and_time.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd81b0da9ca93277dc9cb52c31c6c1f86dc8de7aa1eadaec155825410cb26c04
description: Let applicants see the exact date and time when an application closes. Set an application close date and time on the application timeline record, and the portal displays the deadline in each applicant's local timezone. To enforce the deadline, create a validation rule that prevents submissions after the close date and time.
products:
  - Cross Cloud
release: "262"
---
# Show Application Deadlines with Date and Time

Let applicants see the exact date and time when an application closes. Set an application close date and time on the application timeline record, and the portal displays the deadline in each applicant's local timezone. To enforce the deadline, create a validation rule that prevents submissions after the close date and time.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions where the Education Cloud license is enabled.

**Who:** Users with the Education Cloud Full Access permission set can set the application close date and time. Users with Education Cloud for Experience Cloud Access, Education Cloud Reviewer, and Education Cloud Limited Access can view the deadline.

**How:** On the application timeline record, enter the deadline date and time in the new Application Close Date Time field. The portal displays the deadline in the applicant's local timezone. When the field is empty, the portal displays the Application Close Date value without a time. To prevent late submissions, create a validation rule on the application object.

To include the close time in the Student Recruitment Agent's deadline responses, update your Data Cloud setup for the Application Timeline field. The agent returns the close time in UTC rather than the applicant's local timezone.