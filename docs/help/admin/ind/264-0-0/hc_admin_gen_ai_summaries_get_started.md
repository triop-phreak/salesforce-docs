---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ac2b814857c7469876f8f29403e40718800d1b49434f19f8aa2662b39e5c73d
title: Get Started with Generative AI Summaries
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_gen_ai_summaries_get_started.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_get_started.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7e5dd80201b72643cf88fa385cb1a2a7f935cd781ad78fd77c79e08531a76a1
description: Customize Generative AI Summaries to give users quick access to the exact information they need. Learn the core prompt structure, date-handling logic, and recommended AI models. Discover how the system evaluates providers' credentialing status, handles duplicate records, and constructs URLs. Use prompt nuances and setup configurations to deliver precise, tailored summaries for members, patients, and providers.
products:
  - Health
release: "264"
---
# Get Started with Generative AI Summaries

Customize Generative AI Summaries to give users quick access to the exact information they need. Learn the core prompt structure, date-handling logic, and recommended AI models. Discover how the system evaluates providers' credentialing status, handles duplicate records, and constructs URLs. Use prompt nuances and setup configurations to deliver precise, tailored summaries for members, patients, and providers.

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

- **[Recommended AI Model for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_recommended_ai_model.htm&release=264.0.0&type=5)**  
    For optimal results, summary templates use Vertex AI Gemini 3.1 Flash Lite as their engine.
- **[Generative AI Summary Persona Configuration](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_persona_configuration.htm&release=264.0.0&type=5)**  
    By default, each summary template is optimized for a customer service representative (CSR) persona, which sets the tone, detail level, and relevance of the summary.
- **[How the Generative AI Summary Prompts Work](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_how_prompts_work.htm&release=264.0.0&type=5)**  
    Each of the four separate prompt templates uses a deterministic, structured instruction set to direct the LLM.
- **[When Generative AI Summaries Are Regenerated](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_when_regenerated.htm&release=264.0.0&type=5)**  
    Generative AI summaries use a persona-specific flow to create summaries; Generate Provider & Facility Summary, Generate Patient Summary, or Generate Member Summary. A flow regenerates a summary only when needed.
- **[Specific Logic and Data Handling for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_logic_data_handling.htm&release=264.0.0&type=5)**  
    The strength of the Generative AI Summaries solution lies in its strict data governance and logical rules. The prompt templates enforce precise standards for how information is processed and shown to users.
- **[How diff\_summary Works for Generative AI Summaries](https://help.salesforce.com/s/articleView?id=ind.hc_admin_gen_ai_summaries_diff_summary.htm&release=264.0.0&type=5)**  
    The `diff_summary` block is an internal, read-only change tracking structure included in the input payload.