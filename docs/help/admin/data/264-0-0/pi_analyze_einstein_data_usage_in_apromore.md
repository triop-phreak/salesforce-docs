---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21e25c97d6b552c57266d35534193af3a4ca46c4a1984e1e6b40d813774dc6b8
title: AI and Data Usage in Apromore
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_analyze_einstein_data_usage_in_apromore.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_analyze_einstein_data_usage_in_apromore.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9b5717c4101795b7cf94edf3d1f7ba831e88e3aaf6a989928d43a7715ca566b
description: Apromore AI features use data to generate responses. Review this table to find out what data each Apromore feature uses to help you make informed decisions about privacy, compliance, and how you work with AI in Apromore.
products:
  - Data 360
release: "264"
---
# AI and Data Usage in Apromore

Apromore AI features use data to generate responses. Review this table to find out what data each Apromore feature uses to help you make informed decisions about privacy, compliance, and how you work with AI in Apromore.

For more information on how to manage access to large language models (LLMs), see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_note.png)

Note Salesforce uses data submitted to a predictive AI feature to train global predictive models. Training these models improves your services and helps develop new features available at no additional cost. The information used includes customer-submitted data, as defined in the [Main Services Agreement (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf).

The features in the table don’t use global models, which are models that look for aggregated, anonymous trends across multiple customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27027e53">Product</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27027e56"> AI Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27027e59">Data Used </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d27027e62">Generative AI used</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d27027e53 ">Apromore</td>

            <td data-label="AI Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d27027e56 ">
              <p style="margin-bottom:0;">Process Optimization Agent</p>
            </td>

            <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d27027e59 ">User-provided natural language prompts, context from the active
              event log, and any additional assets the user has attached to the
              chat session.</td>

            <td data-label="Generative AI used" class="slds-cell-wrap" style="vertical-align:top;" headers="d27027e62 ">
              <p> Yes. </p>
              <p>The process optimization agent uses the following AI
                models in order of priority:</p>
              <ul>
                <li>Claude Sonnet 4.6 (via Bedrock)</li>

                <li>OpenAI GPT (latest version)</li>

                <li>Google Vertex AI Gemini (latest version)</li>

              </ul>
              <p style="margin-bottom:0;">The primary model for the process optimization agent is
                Claude Sonnet 4.6 hosted on Amazon Bedrock. If that service
                becomes unavailable, the system automatically routes to OpenAI
                GPT, with Google Vertex AI Gemini serving as the final
                backup.</p>
            </td>

          </tr>
        </tbody>
      </table>