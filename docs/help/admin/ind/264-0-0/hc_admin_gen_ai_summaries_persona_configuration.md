---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d222bedd81e74180fe4bf0316fb97b209d7228486d7e119c1a4297f416bba8b7
title: Generative AI Summary Persona Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_persona_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_persona_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d098ccd04ca4b9e439d69fe20bc96d750c1128e17de7c41173025c71e5db5c
description: By default, each summary template is optimized for a customer service representative (CSR) persona, which sets the tone, detail level, and relevance of the summary.
products:
  - Health
release: "264"
---
# Generative AI Summary Persona Configuration

By default, each summary template is optimized for a customer service representative (CSR) persona, which sets the tone, detail level, and relevance of the summary.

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

To tailor summaries for a different audience, such as a care manager or care coordinator, update the `{person_type}` and `{summary_persona}` variables in the prompt template.

 
| Template | Use Case |
| --- | --- |
| Member | Resolving member questions by phone; focused on open requests, issues, and care journeys. |
| Patient | Resolving patient questions by phone in a contact center, such as questions about appointments, medications, and encounters. |
| Provider | Reviewing an individual provider's credentials, active status, and network participation. |
| Facility | Reviewing a facility provider's compliance, accreditation, and capacity. |