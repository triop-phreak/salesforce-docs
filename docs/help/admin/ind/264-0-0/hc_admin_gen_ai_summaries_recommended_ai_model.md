---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c4af1bd0c40320e60224440ad9bdbdef1ef752c1104e66151b07c87c5316d20
title: Recommended AI Model for Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_recommended_ai_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_recommended_ai_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 168ce9c6c96b73e7c3a3a49bfe72b6794eb2005d9efaf220e2824a7da82b9d5c
description: For optimal results, summary templates use Vertex AI Gemini 3.1 Flash Lite as their engine.
products:
  - Health
release: "264"
---
# Recommended AI Model for Generative AI Summaries

For optimal results, summary templates use Vertex AI Gemini 3.1 Flash Lite as their engine.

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

- **No Backup Model:** This integration doesn't configure a backup or fallback model.
- **Model-Specific Optimization:** The prompt templates match Gemini 3.1 Flash Lite's response constraints, reasoning patterns, and JSON formatting.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_important.png)

Important Using a different LLM or switching to another model can cause unexpected output formats, validation failures, or incorrect summaries. Any change in the underlying model requires comprehensive regression testing of all prompt templates.