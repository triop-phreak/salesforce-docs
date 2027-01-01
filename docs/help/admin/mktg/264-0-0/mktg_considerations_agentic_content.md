---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5dbdcb19bb3cda40922ebb93859cc33a553aaf89d7647131cb613f0502b202b4
title: Considerations for Agentic Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_considerations_agentic_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_considerations_agentic_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 935fbfae349cc514833a277a039676287307b262e4ef0eec9fa81ae422a1b878
description: To use agentic content, consider supported functionality, usage, and limitations and allowances.
products:
  - Marketing
release: "264"
---
# Considerations for Agentic Content

To use agentic content, consider supported functionality, usage, and limitations and allowances.

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

## Language and Locale Support

Agentic content supports these languages and locales.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d74676e49">admin</th>
        <th class="slds-cell-wrap" scope="col" id="d74676e52">end user</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="admin" headers="d74676e49">
          <p>French </p>
          <p>Italian</p>
          <p>German</p>
          <p>Spanish</p>
          <p>Japanese</p>
          <p>Swedish</p>
          <p>Dutch</p>
          <p>Portuguese (Brazil)</p>
          <p>Russian</p>
          <p>Finnish</p>
          <p>Chinese (Simplified)</p>
          <p>Chinese (Traditional)</p>
          <p>Korean</p>
          <p>Thai</p>
          <p>Danish</p>
          <p>Spanish (Mexico)</p>
          <p>Norwegian (Bokmål)</p>
        </td>
        <td class="slds-cell-wrap" data-label="end user" headers="d74676e52">
          <p>Hungarian</p>
          <p>Turkish</p>
          <p>Polish</p>
          <p>Czech</p>
          <p>Indonesian</p>
          <p>Romanian</p>
          <p>Ukrainian</p>
          <p>Vietnamese</p>
          <p>Bulgarian</p>
          <p>Greek</p>
          <p>Hebrew</p>
          <p>Arabic</p>
          <p>English (UK)</p>
          <p>Slovak</p>
          <p>Portuguese (Portugal)</p>
          <p>Slovenian</p>
          <p>Croatian</p>
        </td>
      </tr>
    </tbody></table>

## Large Language Model Support

Agentic content supports the models on the Salesforce generative AI platform, as described in [Large Language Model Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&language=en_US). Calls use a combination of OpenAI models.

## Trust Layer Service Support

Agentic content supports the Trust Layer services provided on the Salesforce generative AI platform, as described in [Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_layer.htm&language=en_US&type=5).

Ask your Salesforce admin about which Trust Layer services are enabled in your org and available for agentic campaigns.

## Region Support

Agentic content supports the geo-aware models supported on the Salesforce generative AI platform, as described in [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&language=en_US).

## AI Generated Images

Generated image files in agentic content include C2PA metadata. This metadata includes tamper-evident digital credentials that contain model and generation details.

## Limitations and Allowances

See [Allocations and Limits](https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_limits_ref.htm&release=264.0.0&type=5 "Some features have limits that impact how much of something you can store or how frequently you can do certain tasks.") and [AI Usage Limits for Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.").

## Agentic Content Data and Privacy

From workspace settings in your agentic content workspace, you can export a copy of workspace data that is useful for compliance review. The export is a ZIP archive that you can download and save.

 
| **Export Item** | **Data description** |
| --- | --- |
| Project metadata | Workspace, project instructions, connected brand, and folder structure. |
| Briefs | All briefs created or attached to this project, including drafts. |
| Content | Email, SMS, MMS, and RCS content rows generated or edited in this project. |
| Assets | Uploaded and AI-generated image files (binary blobs included in the archive). |
| Conversation history | Chat threads, messages, comments, and agent memory for the workspace. |

#### See Also

- [AI Usage Limits for Agentic Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_ac_setup.htm&release=264.0.0&type=5 "Before marketers can generate and refine agentic content and images, prepare your org. Confirm prerequisites and permissions, turn on required channels, configure personalization, and set up the channels you want to create agentic content for.")