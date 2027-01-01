---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fc33fa16ab388b875612f897a23564f016868961b756948791272d7cf20626d8
title: Save Agents Time by Using Customer Self-Enrollment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_save_agents_time_by_using_customer_self-enrollment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_save_agents_time_by_using_customer_self-enrollment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d4114bd3c61c8d11a77000f29b31f2e30254f56b2c2c287857e226f0c718237
description: Based on the contract and members group class, enable customers to view and select one or more eligible plans along with optional coverages, and then rate and enroll. Show the member level premium along with employee and employer contributions for a policy before enrollment. Customers can enroll right away or save the selections for enrolling later.
products:
  - Insurance
release: "264"
---
# Save Agents Time by Using Customer Self-Enrollment

Based on the contract and members group class, enable customers to view and select one or more eligible plans along with optional coverages, and then rate and enroll. Show the member level premium along with employee and employer contributions for a policy before enrollment. Customers can enroll right away or save the selections for enrolling later.

**Where**: This change applies to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package and the Insurance Industries Extension managed package.

**How**: Use these new and enhanced services for self-enrollment:

- `InsCensusServiceStd:getMembers`
- `InsCensusServiceStd:getMembersWithPlans`
- `InsEnrollmentService:getRatedGroupProducts`
- `InsGroupClassService:GetGroupClassesByContract`
- `InsEnrollmentService:enrollFamily`

SEE ALSO

[Enroll Yourself and Your Dependents Into Selected Plans](https://help.salesforce.com/s/articleView?id=ind.insurance_enroll_yourself_and_dependents_into_selected_plans.htm&release=264.0.0&type=5 "After a customer views and selects one or more eligible plans, they can rate and enroll themselves into the selected plans.")