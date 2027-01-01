---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fff36770f26da3cde8ef629329d285126a440dfa908842d3fd22b51b3a420f4a
title: Terminate Policies at Any Time
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_terminate_policies_at_any_time.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_terminate_policies_at_any_time.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c89a28fe07109e0b8440a7ec370ee1c6cf56249357aa4ce6875489fb933652da
description: Terminate policies of the primary members and dependents either individually or in bulk in the middle of a contract. Get notified when the termination is completed and receive a list of errors if termination couldn't be completed.
products:
  - Insurance
release: "264"
---
# Terminate Policies at Any Time

Terminate policies of the primary members and dependents either individually or in bulk in the middle of a contract. Get notified when the termination is completed and receive a list of errors if termination couldn't be completed.

**Where:** This change applies to Enterprise and Unlimited editions of Financial Services Cloud Insurance and Health Cloud with the Insurance Industries Extension package.

**Who**: This feature is available to users with certain add-on licenses for Financial Services Cloud Insurance or Health Cloud.

- Add-ons for Financial Services Cloud Insurance: Insurance Product Administration, Insurance Policy Administration, and Contract and Enroll.
- Add-ons for Health Cloud: Benefit Sales & Administration - Individual & Family Medicare or Benefit Sales & Administration - Group.

**How:** Add the Mid-Term Adjustments LWC Component to the Accounts page. For bulk terminations, upload a CSV file with the policy holders' details and click Bulk Terminate Members. For an individual termination, search for the member record to terminate, and then click Terminate Member.

## See Also

- [Get to Know the New Hire Enrollment and Termination Workflow for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_get_to_know_new_hire_enrollment_termination_workflow_group_benefits.htm&release=264.0.0&type=5 "The Mid-Term Adjustments Lightning web component gives insurance carrier administrators a straightforward way to:")