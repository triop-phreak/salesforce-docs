---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c6d42afabeb97031573e272e5e3075f49e6279d689ab59667301b0c7e735bc0
title: Approve Resubmissions Faster by Using Custom Logic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_adv_approvals_custom_auto_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_custom_auto_approvals.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 431370b8a3752514c8bcaebd6e6752176172a675d448e314bec77a689ba2608b
description: Approval designers can now implement custom logic for auto-approving resubmitted records, overriding smart approval conditions. Make sure that urgent, high-value records move quickly through the approval process. Approval designers can create a custom flow to evaluate any necessary criteria, including checks against the prior submission details. Simplify this verification by using the new Get Previous Related Record Details invocable action within the flow to easily capture the previously submitted record's details. The new Use Custom Auto Approval Logic field on the approval step then stores the custom flow’s decision value to determine if the step is auto-approved.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Approve Resubmissions Faster by Using Custom Logic

Approval designers can now implement custom logic for auto-approving resubmitted records, overriding smart approval conditions. Make sure that urgent, high-value records move quickly through the approval process. Approval designers can create a custom flow to evaluate any necessary criteria, including checks against the prior submission details. Simplify this verification by using the new Get Previous Related Record Details invocable action within the flow to easily capture the previously submitted record's details. The new Use Custom Auto Approval Logic field on the approval step then stores the custom flow’s decision value to determine if the step is auto-approved.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or Revenue Cloud Advanced license where Advanced Approvals is enabled.

**Who:** To edit an approval workflow, you need the Manage Flow user permission.

**How:** From Setup, in the Quick Find box, find and select **Flows**. Open an Advanced Approvals flow.

- Create a custom flow in a background step.
- Open an approval step. On the step’s properties tab, select **Set custom logic for auto-approvals**, and specify the decision value of your custom flow in the Auto-Approve Step field.