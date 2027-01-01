---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9cc311da87862b52249019056f817bf5fbb2fc0cbd7f7f5cb324a1ed3a5fc31
title: Use the Stage Exit Condition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_use_the_stage_exit_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_use_the_stage_exit_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33e02e1177896c5fd9938907ce9b88fa92b11e910ad49a628db36fb151c6d544
description: Serial and approval workflows can easily get stuck in a “waiting” state if the Stage element's exit condition isn't configured properly. The problem occurs when the stage is set to wait for all steps to finish, as it can't account for conditional steps that were never triggered. This creates a deadlock.
products:
  - Revenue Cloud
release: "264"
---
# Use the Stage Exit Condition

Serial and approval workflows can easily get stuck in a “waiting” state if the Stage element's exit condition isn't configured properly. The problem occurs when the stage is set to wait for all steps to finish, as it can't account for conditional steps that were never triggered. This creates a deadlock.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

For example, let's consider a discount approval stage with two steps:

- Step 1
    
    Required if the discount is greater than 10%
- Step 2
    
    Required if the discount is greater than 20%

If a sales rep submits a quote with a 15% discount, **Step 1** will trigger and complete. However, **Step 2** will never start. Since the stage is configured to wait for all steps to finish, it will get stuck waiting for **Step 2**, and the workflow can't move on.

To resolve this, you must define a smarter exit condition. In the Stage element, change the condition to **When the specified requirements are met, the stage is marked Complete**. This allows you to define the exact logic for when the stage should be considered complete by accounting for every possible scenario.

You can apply this logic by following steps as detailed in the [Example: Configure an Approval Workflow](https://help.salesforce.com/s/articleView?id=ind.approvals_example_configure_an_approval_workflow.htm&language=en_US) topic with the values from this example. But, when you’re creating an approval stage, combine these three cases into a single custom requirement. The stage is marked complete when ANY of the following logic blocks is true:

- Discount <= 10%. No approvals are necessary.

**(OR)**

- (Discount > 10% AND Discount <= 20% AND Step 1 review is approved) Step 2 approvals aren’t necessary here.

**(OR)**

- (Discount > 20% AND Step 1 AND Step 2 reviews are complete)

**(OR)**

- (Discount > 20% AND Step 1 review has been rejected) Step 2 approvals aren’t necessary here.

The logic should look like this.

![Exit Condition](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/revenue/images/adv_approvals/approvals_exit_condition.png)