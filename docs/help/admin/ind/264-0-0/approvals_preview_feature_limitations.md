---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e04ab7fdf01bc713a3d906197ac94ea2cb9b6bc2547f9980f1f8d0d3f4bd353
title: Preview Approvals Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_preview_feature_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_preview_feature_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a03d17473ed8ee68c0769c55dc85e7fbd6257489ffeded8352f1071ce520fcce
description: Keep these considerations in mind when working with Preview Approvals.
products:
  - Revenue Cloud
release: "264"
---
# Preview Approvals Considerations

Keep these considerations in mind when working with Preview Approvals.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

- You can use Preview Approvals only with the Autolaunched Flow Approval Process (No Trigger) flow type.
- Steps that have entry conditions based on runtime or asynchronous evaluations, such as subflows in background steps, aren’t shown during preview. As a workaround, [set mock output values](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_rollback_mode.htm&language=en_US) for these evaluations in Flow Builder.
- Preview Approvals treats all referenced steps as required dependencies and doesn’t distinguish between AND and OR conditions. For example, if a step is configured to start after Step A OR Step B, the preview shows it as dependent on both.
- You can’t pass input variables to the flow manually during preview. If the flow requires input variables, [configure default values](https://help.salesforce.com/s/articleView?id=platform.orchestrator_troubleshoot_debug_orchestration_rollback_mode.htm&language=en_US) for them in Flow Builder.
- The preview doesn’t show the dependencies between approval steps that belong to different chains. However, the steps are shown in their sequential order.
- If an internal error occurs during preview, verify that each stage has a valid exit path and the steps aren't assigned to approvers of type Resource.