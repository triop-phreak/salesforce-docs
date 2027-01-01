---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6aa77b1e7ec31bae7d0f28dfc71399fa3061d4708edbfd6ee2b799c1b2e88033
title: Smart Approval Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_smart_approval_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_smart_approval_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 715b2a3a177b521857c2832871eda7ebbd823589dbefc87d0a861b5e1ac78a22
description: This section covers eligibility rules and known constraints for the Smart Approvals feature.
products:
  - Revenue Cloud
release: "264"
---
# Smart Approval Limitations

This section covers eligibility rules and known constraints for the Smart Approvals feature.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Smart Approval Eligibility - Evaluation Flows

Using an evaluation flow as an entry or exit condition in any approval step marks the entire flow as ineligible, violating a key constraint for Smart Approvals. To resolve this issue, update the workflow to incorporate those conditions directly.

## Smart Approval Eligibility - Decision Nodes

A flow is considered ineligible if you add a decision node before a stage when you add the condition **When the stage starts, the step starts** in an approval step. To resolve this issue, update the approval step's entry conditions to directly include the criteria from the preceding decision node.

## Unsupported Data Types for Smart Approval

Approval conditions must use a supported **Number** or **Text** data type to be eligible for auto-review in Smart Approvals.

## Smart Approval Trigger Requirement

A record's preceding submission status must be **Rejected** or **Recalled** for the resubmission to be eligible for Smart Approval evaluation.

## Smart Approval Version Dependency

Smart Approvals are dependent on a consistent flow definition version. If the active flow definition version changes between the original submission and a resubmission, Smart Approvals won’t be considered. To ensure correct function,a resubmission must use the same flow definition version as the original submission to be eligible for Smart Approval evaluation.

## Smart Approval Logic Constraint

Using the NOT operator in custom entry logic marks the approval step as ineligible for Smart Approvals. To resolve this issue, you must rebuild the logic using only positive conditions to achieve the same outcome.

## Smart Approval Limitation Post-Reassignment

Reassigning a work item during the original submission's execution marks the resubmission as ineligible for Smart Approvals. This scenario will require a manual review of the work item.