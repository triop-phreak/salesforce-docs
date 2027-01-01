---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 411f81413cf138c33b3d22d77a21d53234363445893e9e6a6bb5e013a623d34f
title: Preview Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_preview_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_preview_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91b20de1ac00505fd2382b1da858ca28b5b4aec29d031e35969ff70f90076c5b
description: Review the steps, chains, and approvers for a record before you submit it. Preview Approvals evaluates the record's field values and simulates the approval steps triggered. During the preview, approval-related records aren’t created or modified.
products:
  - Revenue Cloud
release: "264"
---
# Preview Approvals

Review the steps, chains, and approvers for a record before you submit it. Preview Approvals evaluates the record's field values and simulates the approval steps triggered. During the preview, approval-related records aren’t created or modified.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

Approval steps are shown in sequence within each chain, along with their dependencies. The step dependencies are evaluated by using the step entry conditions configured in the associated flow.

![A preview of an approval workflow.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_preview_concept.png)

The preview window shows the following for each step:

- Approval Chain: The chain associated with the step.
- Assignee: The user, group, or queue assigned to approve the step.
- Status: The status of the approval step, which is Not Submitted by default.
- Approval Condition: The name of the condition that triggered the step.

- **[Example: How Step Conditions Affect a Preview](https://help.salesforce.com/s/articleView?id=ind.approvals_preview_example.htm&release=264.0.0&type=5)**  
    See how step entry conditions in your workflow determine the order and visibility of approval steps during preview.
- **[Preview an Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_preview.htm&release=264.0.0&type=5)**  
    To visualize the approval journey of your submission, add the Approval Workflow component to your record page. The preview sorts steps by their chain name and shows them in their sequence order.

#### See Also

- [Preview Considerations](https://help.salesforce.com/s/articleView?id=ind.approvals_preview_feature_limitations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with Preview Approvals.")