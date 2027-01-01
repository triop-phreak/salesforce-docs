---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58bdc936289681fec204e7cb78a34359f3dead1c95fb823e1de82ce0f26fd632
title: Get Real-Time Calculations of Employee and Employer Contributions for a Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_get_realtime_calc_employee_and_employer_contributions_for_a_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_get_realtime_calc_employee_and_employer_contributions_for_a_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e7e0ab3be1bffe14b04980a2c4232c8df9c5a183db1f1e333888aae5b711332d
description: See the split between employee and employer contributions while creating policies. Calculations during initial bulk enrollment and new hire enrollment are based on the specified group class of the primary members.
products:
  - Insurance
release: "264"
---
# Get Real-Time Calculations of Employee and Employer Contributions for a Policy

See the split between employee and employer contributions while creating policies. Calculations during initial bulk enrollment and new hire enrollment are based on the specified group class of the primary members.

**Where:** This change applies to Enterprise and Unlimited editions of Financial Services Cloud Insurance and Health Cloud with the Insurance Industries Extension package.

**Who**: This feature is available to users with certain add-on licenses for Financial Services Cloud Insurance or Health Cloud.

- Add-ons for Financial Services Cloud Insurance: Insurance Product Administration, Insurance Policy Administration and Contract and Enroll.
- Add-ons for Health Cloud: Benefit Sales & Administration - Individual & Family Medicare or Benefit Sales & Administration - Group.

**How:** Specify the group classes for primary members in the large group enrollment and new hire enrollment CSV files. After you upload the file for enrollment, the employee and employer contributions for the policies are calculated based on the group class specified for the primary members.

## See Also

- [Group Benefits Census Management for New Hire Enrollment and Termination Workflows in the Salesforce Data Model](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_census_management_new_hire_enrollment_termination_salesforce_data_model.htm&release=264.0.0&type=5 "The Mid-Term Adjustments Lightning web component for the Salesforce data model shows group members, dependents, and plan selections. The hierarchical tree view helps brokers and insurance carrier administrators browse through large, detailed data sets more efficiently.")