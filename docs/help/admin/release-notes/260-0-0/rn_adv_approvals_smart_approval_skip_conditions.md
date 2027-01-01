---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b471075621110c5c8d0c151f65868ce8b3632107b68c4e16673afa87c1c2d4bc
title: Process Smart Approvals Faster by Skipping Condition Checks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_adv_approvals_smart_approval_skip_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_adv_approvals_smart_approval_skip_conditions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bab812b6af86d538742669749425d3a349d0b76d3033974efc9838b4136fe756
description: Give approval designers the option to skip the evaluation of the entry conditions in an approval step within a smart approval process. Help them save approval processing time by skipping unnecessary condition checks from resubmission evaluation based on your workflow’s context. For instance, if the submitted record description is empty during resubmission, designers can skip the condition if it’s irrelevant to the evaluation.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Process Smart Approvals Faster by Skipping Condition Checks

Give approval designers the option to skip the evaluation of the entry conditions in an approval step within a smart approval process. Help them save approval processing time by skipping unnecessary condition checks from resubmission evaluation based on your workflow’s context. For instance, if the submitted record description is empty during resubmission, designers can skip the condition if it’s irrelevant to the evaluation.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Growth or Revenue Cloud Advanced license where Advanced Approvals is enabled.

**Who:** To skip conditions from smart approval evaluation in an approval workflow, you need the Manage Flow user permission.

**How:** From Setup, in the Quick Find box, find and select **Flows**. Open the flow that has Smart Approvals turned on, and then open the approval step’s Properties tab. In the Smart Approval Skip Conditions field, enter the sequence numbers of the entry conditions that you want to skip from smart approval evaluation, separated by commas.