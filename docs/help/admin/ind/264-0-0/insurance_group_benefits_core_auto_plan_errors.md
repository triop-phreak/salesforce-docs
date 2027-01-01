---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2943fe19d42a49c8356d9bd8f80c44023e356133e22f7bfaf0155262070a55b
title: Automated Plan Assignment Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_auto_plan_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4fdf574ae33e0b86086bc2a11c2228fece0138eaef3176420b96f0dd6e47c474
description: Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.
products:
  - Insurance
release: "264"
---
# Automated Plan Assignment Errors

Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Automated plan assignment errors are the row-level failures that the system reports when a census upload can't resolve a member's plans or data.

## Multiple Eligible Plans for a Category

If more than one contract group plan is eligible for a member in a product category and no explicit plan is provided in the CSV, the system returns an error for that member. To resolve:

- Provide the plan explicitly in the CSV for that member and category.
- Update the contract so only one plan per category is eligible for that group class.

## Dependent Plan Not a Subset of the Primary Member's Plan

If a dependent's plan selection is not a subset of the primary member's root plan, the system returns an error for the dependent's plan. The system honors the dependent input but errors out the invalid plan.

## Missing Required Member Data

Members with missing or incorrect First Name, Last Name, or Email values may not be matched correctly and can result in enrollment errors.

## Plan Not Eligible for a Group Class

If the CSV specifies a plan for a member but that plan is not eligible for the member's group class, the system returns an error for that member. To resolve, update the member's group class assignment or update the contract group plan eligibility to include their class.

## Invalid Enum Field Value

If a column in the CSV contains a value that is not a valid enum option for that field, the system returns an error for that row. To resolve, correct the value in the CSV using a valid field option and re-upload.

## Invalid Override Type Value

If the Override Type column contains an invalid value (a value other than Default, Override Attributes, or Override Plans and Attributes), the system cannot save that member row. The member and all their dependents fail. Dependents fail because the primary member has an error. To resolve, correct the override type value in the CSV and re-upload.

## Reviewing and Fixing Errors

When the census upload completes with errors, the error CSV is generated automatically and attached to the Group Census record in the Notes & Attachments related list. Review the error descriptions in the CSV, correct the data or update the group census member record directly using the action menu, then re-upload the corrected file.

## Batch Job Status

| Batch Job Status | What it means |
| --- | --- |
| Completed | All members enrolled successfully. |
| Completed with errors | Some members failed. Review the error CSV. |
| Failed | Check system resource availability. |