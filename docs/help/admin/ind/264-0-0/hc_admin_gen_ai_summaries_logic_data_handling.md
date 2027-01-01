---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a897da6f43aad92aafbfbb39f83ea6632172f46fafb3635d227708e16cda670e
title: Specific Logic and Data Handling for Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_logic_data_handling.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_logic_data_handling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce1eff8dfc92a34e204ee34eb12d2b736c466833b792fda92044ad7de3bb5006
description: The strength of the Generative AI Summaries solution lies in its strict data governance and logical rules. The prompt templates enforce precise standards for how information is processed and shown to users.
products:
  - Health
release: "264"
---
# Specific Logic and Data Handling for Generative AI Summaries

The strength of the Generative AI Summaries solution lies in its strict data governance and logical rules. The prompt templates enforce precise standards for how information is processed and shown to users.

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

## Date Handling and Windows

Dates are a critical component of summary logic. The system uses a strict date-handling workflow to prevent issues with timezone drifts or mismatched computer clocks.

- **Single Source of Truth:** All calculations use the `payload.current_date` field provided in the input JSON as the baseline for "today". The AI **never** uses the system or local computer date.
- **Calculations Powered by Current Date:**
    - **Recent Activity / 30-Day Window:**
        - _Member / Patient:_ Filters and summarizes "Open Requests & Issues" from the last 30 days.
        - _Provider / Facility:_ Filters and summarizes "Recent Requests" from the last 30 days.
    - **Credentialing Due / 90-Day Window:** Provider and Facility summaries use a 90-day window from `payload.current_date` to flag upcoming credentialing renewals.
- **Missing Current Date Fallback:** If `current_date` is unavailable in the Member or Patient data, the system falls back to the most recent date found within the record payload as "today". In this scenario, the AI is instructed to avoid overly precise elapsed-time statements (e.g., "3 days ago") to prevent inaccurate reporting.
- **Date and Time Formats:**
    - Dates are uniformly shown in the `M/D/YYYY` format (e.g., `9/23/2026`).
    - Member and Patient summaries can show time in a 12-hour format (e.g., `10:30am`).

## URL Generation and Data 360 Sources

The system balances utility with safety when generating record links to prevent broken navigation or security issues.

- **Salesforce Record IDs:** The system never displays raw Salesforce record IDs directly to the user, strictly embedding them as variables within URLs.
- **Data 360 Restrictions:** The system **does not generate record URLs** for information sourced from Salesforce Data 360. Because Data 360 Data Model Objects (DMOs) do not have standard Salesforce Lightning record pages, the system suppresses URL creation even if a record contains an ID.
- **Data 360 Sources Representation:** Data 360 information is still shown as a valid source. It shows the source name and source type, but without an active hyperlink. This prevents users from clicking broken or non-existent page links.

## Duplicate Records and Data Ownership

- **Key Insights De-duplication:** To save screen space and avoid redundancy, the detailed sections exclude any record that appears in `keyInsights`.
    - _Exception:_ The Provider and Facility templates bypass this rule for **Network Participation & Facilities** and **credentialing information**, allowing them to appear in both sections for complete context.
- **One Record Per Row:** The system evaluates and displays each record on its own line, never combining or aggregating multiple record IDs into a single row.
- **Data Ownership Enforcement:** The summary strictly includes records belonging to the subject under review. If a record belongs to another person connected through the same account or Data 360 graph, it is excluded. If the ownership of a record can't be definitively determined from the input, the AI is instructed to exclude the record rather than make an assumption.
- **Provider vs. Facility Separation:** The Provider template rejects Facility Provider data, and the Facility template rejects Individual Provider data.

## Credentialing Status Calculation (Provider & Facility Only)

The Provider and Facility templates calculate an overall credentialing status that appears as the very first word of the Quick Summary. The system calculates status based on a "worst-first" evaluation rule:

`Overall Status = max(Most Serious Status Found)`

A record can only make the overall status worse, not better. For example, an "Active" status on one record can't override an "Expired" status on another. The system evaluates only fields containing active values.

  
| Category | Condition | Status |
| --- | --- | --- |
| Date-Based | More than 90 days from `current_date` | Compliant |
| Date-Based | Within the next 90 days | Credentialing Due |
| Date-Based | Already expired | Non-Compliant |
| Status-Based | Active / True | Compliant |
| Status-Based | Inactive / False | Non-Compliant |
| Adverse Action | Status is "Revoked" or "Suspended" | Non-Compliant |

- **Records Evaluated (Provider):** Board Certification, Business License, Adverse Action.
- **Records Evaluated (Facility):** Business License, Accreditation, Adverse Action.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The system skips records with no relevant or filled information and excludes them from the calculation.

## Key Insights & Recommendations Priority

- **Low-Priority Exclusion (Patient, Provider, and Facility):** The system automatically excludes low-priority records—specifically those marked as _Low_, _Normal_, _Routine_, _Mild_, or _Informational_—from `keyInsights`. For Provider and Facility, the system also excludes records marked as Standard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The system defines priority strictly by the values in objective fields, such as priority and severity. AI doesn't define priority.

- **Deterministic Tie-Breakers (Provider & Facility):** If two records have the same priority level, the system resolves the tie using:
    1. The most recent date.
    2. The Salesforce Record ID as the final, absolute tie-breaker. This ensures identical inputs consistently yield identical results.
- **Grounding Recommendations (No AI Hallucinations):** Recommendations are based **only** on Quick Actions physically present in the input JSON data. The AI can't invent, hallucinate, or suggest actions that are not explicitly provided.
    - Each recommendation includes: Action title, API name, Label, Record ID (if applicable), and the reasoning behind the recommendation.
    - If no applicable quick actions are found in the input, the recommendations block remains blank.
    - Recommendations are optional. Turn them on during setup. If your org has no configured quick actions, the summary doesn't include recommendations.