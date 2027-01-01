---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4fbf842dd5d68a60ab91d21409b7479db6cae4bd9920e4c44415200a20ec193c
title: Bulk Enrollment Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_bulk_enrollment_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_bulk_enrollment_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 065f77141d866a701100a227a67e9e370cceca287bee36acfa4ad588467c4cbc
description: The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.
products:
  - Insurance
release: "264"
---
# Bulk Enrollment Errors

The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

## Common Bulk Enrollment Errors

The most common errors in asynchronous census enrollment occur because of incorrect or incomplete input in the census. But flow configuration and exceptions can also cause asynchronous rating errors. The batch job status can help you locate where in the enrollment process an error happened.

If the enrollment census uses automated plan assignment, see [Automated Plan Assignment Errors](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_errors.htm&release=264.0.0&type=5 "Errors in automated plan assignment occur when the contract has multiple eligible plans for a category, when dependent plan selections are invalid, or when required member data is missing.") for errors that occur when the system can't resolve a member's plans or data.

| Batch Job Status | Where the Error Happened |
| --- | --- |
| Completed with errors | Enrollment flow |
| Completed | Enrollment flow completed |
| Failed | Failed to schedule the job due to non-availability of jobs |

## Business-specific Enrollment Errors

During enrollment, you may encounter errors that occur when certain business logic is not met.

| Feature Name | Usage | Error Message | Batch Job Status |
| --- | --- | --- | --- |
| Duplicate Policy Check | If an active policy already exists for a member, avoid creating another policy for the same member within the same plan category. | We couldn’t create policy records for these members because the members are already enrolled: {member names}. | A policy already exists for the member {member name} in the category {category name} with the policy number {policy number}. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note This error appears only if the Is Duplicate Check field is set to True in the Process Member Enrollment action.