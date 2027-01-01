---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e03b8f85c4e2c145d59654c101f27bda6292d58d534758aa307b101592be707d
title: Flash Agent in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_flash.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_flash.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 52ce2016433d5c6acf71cddf5808204611b9adb08ddb9a2ee052e58fd26af6b2
description: Use the Regrello Flash Agent to route and triage work, approve or reject tasks, extract simple information from documents, and fill out forms.
products:
  - Cross Cloud
release: "264"
---
# Flash Agent in Regrello

Use the Regrello Flash Agent to route and triage work, approve or reject tasks, extract simple information from documents, and fill out forms.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d21646e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d21646e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## When to Use the Flash Agent

Use for quick and simple decision making. The Flash Agent is optimized for speed and scale. It has no specialized tools and relies solely on large language model reasoning, which makes it well suited to simple decision-making.

## What Rules-Based Decision-Making Means

Rules-based decision-making means that the Flash Agent follows explicit criteria that you provide in the task description to select a result. For best results, define clear conditions and expected outputs, such as what qualifies as high priority versus low priority.

If rules are vague or conflicting, results can be inconsistent. Keep rules specific, ordered, and easy to evaluate.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-agentforce_operations-264-0-0-production-enus/5deff087-c30e-4bac-914d-a5e32d5960a8/images/icon_tip.png)

Tip To capture the agent's reasoning, add a text field to the task and ask the agent to explain why it made the decision.

## Capabilities

  
| Capability | Description | Example |
| --- | --- | --- |
| Rules-based decision making | Perform routing or triage based on a defined set of criteria. | Route incoming emails to Support, Finance, or Legal based on issue type. |
| Rules-based document tasks | Classify or triage files by evaluating document or image content with simple logic. | Classify package damage as water damage, shortage, physical damage, or no damage. |
| Task approval or rejection | Approve or reject tasks by using rules provided in the task description. | Approve only if invoice price equals contract price. |
| Data extraction from text fields | Extract structured values from unstructured text. | Extract claim type, claim date, and claim amount from an email body. |
| Large form prefill | Fill many requested fields to pre-populate forms for human review. | Pre-populate a supplier onboarding form from a supplier information PDF. |