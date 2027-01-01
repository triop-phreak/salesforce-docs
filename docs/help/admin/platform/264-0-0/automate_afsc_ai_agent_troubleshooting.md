---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac515db5a9270dc216c4c4e34fea67ef400757dae2dcec3dc462a2d145a8a9e4
title: Troubleshoot AI Agent Tasks in Regrello
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_afsc_ai_agent_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 026e8a27fdb5521e4ea30c21aaed96990e5afdd0f0b96b6b73a8566c0f090f22
description: Use this guide to diagnose and fix common AI agent issues in Regrello.
products:
  - Cross Cloud
release: "264"
---
# Troubleshoot AI Agent Tasks in Regrello

Use this guide to diagnose and fix common AI agent issues in Regrello.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="1" style="text-align:left;vertical-align:top;" id="d11304e37">License Required</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="License Required" class="slds-cell-wrap" style="vertical-align:top;" headers="d11304e37 ">
            <p>This feature is a workspace that’s external to your Salesforce org and requires
              a Regrello license. </p>
            <p style="margin-bottom:0;">To purchase a Regrello license, contact your Salesforce account
              executive.</p>
          </td>

        </tr>
      </tbody>
    </table>

## Common Issues and Resolutions

 
| Issue | Possible resolutions |
| --- | --- |
| The task takes too long to complete | Try again later if large language model service demand is high. Reduce parallel AI tasks and use smaller files when possible. |
| Outputs are empty or not relevant | Confirm that all required documents and shared fields were explicitly provided to the task. |
| Outputs are random or hallucinated | Provide complete source data and realistic test values. Avoid placeholder-only test values. |
| Data source field fails to populate | Turn on AI access for the data source, keep requested rows limited, and align search wording to actual table values. |
| Agent generates poor plans | Restart with feedback for the agent. Make instructions more explicit. Split overly complex tasks into smaller tasks. See [Write Effective Instructions for AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_write_effective_ai_agent_prompts.htm&release=264.0.0&type=5 "When configuring a task assigned to an AI agent, use these guidelines to write effective instructions in the Description field in Regrello. Clear instructions lead to more reliable results.") and the Test Your AI Agent Tasks section in [Get AI Agent Tasks Ready for Run Time in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_get_ready.htm&release=264.0.0&type=5 "Before you publish a blueprint, make sure that your AI agent tasks are tested and producing reliable results. This section walks you through how plans work, how to test them, and how to lock them for consistent run-time behavior in Regrello."). |
| .docx template filling fails | Verify that variables use exact syntax such as `{{ supplier_name }}`. |

#### See Also

- [Write Effective Instructions for AI Agent in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_write_effective_ai_agent_prompts.htm&release=264.0.0&type=5 "When configuring a task assigned to an AI agent, use these guidelines to write effective instructions in the Description field in Regrello. Clear instructions lead to more reliable results.")
- [AI Agent Limits and Considerations in Regrello](https://help.salesforce.com/s/articleView?id=platform.automate_afsc_ai_agent_limits.htm&release=264.0.0&type=5 "Review AI agent limitations and considerations before assigning a task to an agent.")