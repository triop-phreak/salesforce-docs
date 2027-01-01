---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b49ee8be42f9345ac5d2793c57948b1f70a85ee61b77b56d8756388c1094c61b
title: When Generative AI Summaries Are Regenerated
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_when_regenerated.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_when_regenerated.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c0c62e81d1d3ca7656273d345d92128303a8417b4c5d1317734c4a9deaf97e
description: Generative AI summaries use a persona-specific flow to create summaries; Generate Provider & Facility Summary, Generate Patient Summary, or Generate Member Summary. A flow regenerates a summary only when needed.
products:
  - Health
release: "264"
---
# When Generative AI Summaries Are Regenerated

Generative AI summaries use a persona-specific flow to create summaries; Generate Provider & Facility Summary, Generate Patient Summary, or Generate Member Summary. A flow regenerates a summary only when needed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

Before calling the LLM, the flow checks whether the record data changed since the last summary.

- **Existing Summary Returned:** If the data is unchanged and the summary is from today, the flow returns the existing summary to the client without calling the LLM.
- **Regeneration Required:** If the data changed, it's a new day, or this is the first summary, the flow calls the LLM to regenerate the summary from the current payload and any `diff_summary`.
- **Idempotency (Consistent Output):** The strict instructions in the prompt templates make sure that unchanged input produces the same deterministic output every time.