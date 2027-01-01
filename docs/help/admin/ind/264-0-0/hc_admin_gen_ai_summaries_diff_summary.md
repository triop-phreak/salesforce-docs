---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3653ad1c4f81439d23a34461a5e5012e29329286ea082643625ea309de3d275b
title: How diff_summary Works for Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_diff_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_diff_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: efa83e179716c54359b6732e0aa4ffe9544fd2f74a168dc2eb9942c4405d5799
description: The diff_summary block is an internal, read-only change tracking structure included in the input payload.
products:
  - Health
release: "264"
---
# How `diff_summary` Works for Generative AI Summaries

The `diff_summary` block is an internal, read-only change tracking structure included in the input payload.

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

- **System Managed Configuration:** The platform data layer automatically generates `diff_summary` without requiring manual user configuration.
- **Regeneration Check:** Before calling the LLM, the flow runs the Calculate Record Diff action, which compares the current record data with the data saved from the last summary. The flow regenerates the summary if the data changed, if it's a new day, or if this is the first summary. Otherwise, the flow returns the existing summary without calling the LLM. Regenerating daily keeps the 30-day and 90-day date windows accurate.
- **Missing `diff_summary`:** If a `diff_summary` isn't available, such as for the first summary, the AI summarizes from the current payload only and doesn't invent changes.
- **Change-Context Awareness:** The AI uses this metadata to recognize how records have changed recently, allowing it to highlight modifications during interactions. For Provider and Facility, the AI ignores cosmetic changes, such as a mailing-address update.
- **User-Facing Suppression:** The system strictly forbids the AI from showing raw change-tracking terminology or the `diff_summary` label to the user. The AI uses this data solely for context, keeping the output clean and professional.
- **Facility Template Rigor:** The Facility template handles changes with extra precision:
    - A change can alter _how_ a record is described.
    - A change does _not_ determine whether a record appears.
    - Record visibility is determined solely by the current `payload` data.