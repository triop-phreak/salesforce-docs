---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed9225bd6f3e7a674324a7c4d5463b867924b7dc349bf6e5632bc107124eecb1
title: Large Language Model Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_large_language_model_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_large_language_model_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7126f7f54021c5cb515d5c08dd35d91464c370d8ea03d459bb7568e73c1f8e6
description: Understand supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Identify the Salesforce-managed models that are available out of the box. Learn how you can bring your own model (BYOLLM) by using AI Models (formerly Einstein Studio).
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Large Language Model Support

Understand supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Identify the Salesforce-managed models that are available out of the box. Learn how you can bring your own model (BYOLLM) by using AI Models (formerly Einstein Studio).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Changing the model can affect your usage, see [Einstein Usage](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&release=264.0.0&type=5 "Salesforce provides several options for how you pay for AI usage.").

## Agentforce Models

This page focuses on supported LLMs for embedded features, such as Prompt Builder. For model options in Agentforce, see [Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&release=264.0.0&type=5 "We recommend using the Salesforce Default model option for Agentforce, which enables Salesforce to select the best model mix for agent accuracy and performance. But you can choose an AWS-Hosted or Google Gemini model option instead.").

## Salesforce-Managed Models

Quickly get started with generative AI features by choosing a Salesforce-managed model. Features like Prompt Builder and the Models API allow you to customize AI implementations with different models and use them in your apps. Salesforce-managed models are enabled by default to speed up the configuration process.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note If a request fails to process in the designated region(s), Salesforce-Managed Models eventually re-route to a US region to avoid returning an error. You can disable this behavior for some models by turning on "Enable In-Region Model Requests Only" from Einstein Setup. See [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&release=264.0.0&type=5 "The Einstein generative AI platform routes large language model (LLM) requests to servers that are closest to where your Einstein generative AI platform instance is located. Geo-aware routing includes LLM API requests made by Einstein generative AI features that use the Einstein generative AI platform.") for more info.

This table lists the Salesforce-managed models that are available for embedded features, such as Prompt Builder. For Agentforce, see the Agentforce Models section.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:15.119047619047619%">
          <col style="width:15.119047619047619%">
          <col style="width:19.761904761904763%">
          <col style="width:14.404761904761903%">
          <col style="width:23.69047619047619%">
          <col style="width:11.904761904761903%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e92">
              <strong>Model Provider</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e98">
              <strong>Model Family</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e104">
              <strong>Version</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e110"><strong>Usage Type</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e114">
              <strong>Model Regions</strong>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d143916e121">
              <strong>Notes</strong>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Salesforce</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Koa Express</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">SalesforceKoaExpress-2026-10-08</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Amazon)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Nova Lite</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">nova-lite-2024-12-04</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: apac.amazon.nova-lite-v1:0, ca.amazon.nova-lite-v1:0,
              eu.amazon.nova-lite-v1:0, us.amazon.nova-lite-v1:0</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Amazon)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Nova Pro</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">nova-pro-2024-12-04</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: apac.amazon.nova-pro-v1:0, eu.amazon.nova-pro-v1:0,
              us.amazon.nova-pro-v1:0</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Amazon)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Nova 2 Lite</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">nova-2-lite-v1:0-2025-12-02</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: us.amazon.nova-2-lite-v1:0, eu.amazon.nova-2-lite-v1:0, jp.amazon.nova-2-lite-v1:0</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Haiku 4.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-haiku-4-5-20251001</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-haiku-4-5-20251001-v1:0,
              eu.anthropic.claude-haiku-4-5-20251001-v1:0,
              jp.anthropic.claude-haiku-4-5-20251001-v1:0,
              us.anthropic.claude-haiku-4-5-20251001-v1:0</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_anthropic.htm&amp;release=264.0.0&amp;type=5" title="LLM requests for Anthropic on AWS Bedrock are routed to the nearest AWS data center where a model endpoint is available.">Geo-Aware Routing for Anthropic</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Haiku 5.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-haiku-5-5-2026-10-07</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-haiku-5-5,
              eu.anthropic.claude-haiku-5-5, jp.anthropic.claude-haiku-5-5,
              us.anthropic.claude-haiku-5-5</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 4.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-4-5-20251101</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 4.6</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-4-6-2026-02-05</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-opus-4-6-v1,
              eu.anthropic.claude-opus-4-6-v1, us.anthropic.claude-opus-4-6-v1</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 4.7</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-4-7-2026-04-16</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: eu.anthropic.claude-opus-4-7, jp.anthropic.claude-opus-4-7,
              us.anthropic.claude-opus-4-7</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 4.8</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-4-8-2026-05-28</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-opus-4-8, eu.anthropic.claude-opus-4-8,
              jp.anthropic.claude-opus-4-8, us.anthropic.claude-opus-4-8</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-5-2026-07-24</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-opus-5, eu.anthropic.claude-opus-5,
              in.anthropic.claude-opus-5, us.anthropic.claude-opus-5</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Opus 5.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-opus-5-5-2026-09-22</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-opus-5-5, eu.anthropic.claude-opus-5-5,
              jp.anthropic.claude-opus-5-5, us.anthropic.claude-opus-5-5</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Sonnet 4.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-sonnet-4-5-20250929</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-sonnet-4-5-20250929-v1:0,
              eu.anthropic.claude-sonnet-4-5-20250929-v1:0,
              jp.anthropic.claude-sonnet-4-5-20250929-v1:0,
              us.anthropic.claude-sonnet-4-5-20250929-v1:0</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Sonnet 4.6</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-sonnet-4-6-2026-02-17</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-sonnet-4-6,
              eu.anthropic.claude-sonnet-4-6, jp.anthropic.claude-sonnet-4-6,
              us.anthropic.claude-sonnet-4-6</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Sonnet 5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">anthropic.claude-sonnet-5-2026-06-30</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-sonnet-5, eu.anthropic.claude-sonnet-5,
              us.anthropic.claude-sonnet-5</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Anthropic)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Claude Sonnet 5.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">claude-sonnet-5-5-2026-09-28</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Inference profiles: au.anthropic.claude-sonnet-5-5,
              eu.anthropic.claude-sonnet-5-5, jp.anthropic.claude-sonnet-5-5, us.anthropic.claude-sonnet-5-5</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (NVIDIA)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Nemotron 3 Nano 30B</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">nvidia.nemotron-nano-3-30b</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Brazil, India, Italy, Japan, United Kingdom, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (NVIDIA)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Nemotron 3 Super 120B</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">nvidia.nemotron-super-3-120b-2026-03-11</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Australia, Brazil, India, Italy, Japan, United Kingdom, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Bedrock (Mistral)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Ministral 14B 3.0</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">mistral.ministral-3-14b-instruct-2025-12-02</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-4o (GPT 4 Omni)</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-4o-2024-11-20</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States </p>
              <p style="margin-bottom:0;">Azure OpenAI: Australia, Brazil, Canada, France,
                Germany, India, Japan, Sweden, Switzerland, United Kingdom, United
                States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-4o-mini (GPT 4 Omni Mini)</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-4o-mini-2024-07-18</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States </p>
              <p style="margin-bottom:0;">Azure OpenAI: France, Germany, Japan, Sweden, United
                Kingdom, United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-4.1</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-4.1-2025-04-14</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States </p>
              <p style="margin-bottom:0;">Azure OpenAI: Australia, Brazil, Canada, France,
                Germany, India, Italy, Japan, Singapore, Sweden, United Kingdom, United
                States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_openai.htm&amp;release=264.0.0&amp;type=5" title="A geo-aware model, such as GPT 4.1, uses OpenAI or Azure OpenAI to service LLM requests. The same underlying model is used by OpenAI and Azure OpenAI.">Geo-Aware Routing for OpenAI and Azure OpenAI</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-4.1 Mini</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-4.1-mini-2025-04-14</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States </p>
              <p style="margin-bottom:0;">Azure OpenAI: Australia, Canada, India, Japan, United
                Kingdom, United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5-2025-08-07</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: Sweden, United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT-5 Mini</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5-mini-2025-08-07</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: Sweden, United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.1</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.1-2025-11-13</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: France, India, Sweden, United
                States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.2</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.2-2025-12-11</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.4</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.4-2026-03-05</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: France, Germany, Japan, Sweden,
                Switzerland, United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.4 Mini</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.4-mini-2026-03-17</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.5</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.5-2026-04-24</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">
              <p>OpenAI: United States</p>
              <p style="margin-bottom:0;">Azure OpenAI: France, Germany, Sweden, Switzerland,
                United States</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.6 Luna</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.6-luna-2026-07-09</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">France, Germany, India, Italy, Norway, Poland, Spain, Sweden, Switzerland,
              United Kingdom, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.6 Terra</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.6-terra-2026-07-09</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">France, Germany, India, Italy, Norway, Poland, Spain, Sweden, Switzerland,
              United Kingdom, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 5.6 Sol</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-5.6-sol-2026-07-09</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">Australia, France, Germany, India, Italy, Japan, South Korea, Norway, Poland,
              Singapore, Spain, Sweden, Switzerland, United Kingdom, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 6 Sol</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-6-sol-2026-09-22</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 6 Luna</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-6-luna-2026-09-22</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 6 Astra</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-6-astra-2026-09-03</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 6.1 Sol</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-6.1-sol-2026-09-29</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">OpenAI and Azure OpenAI</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">GPT 6.1 Terra</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gpt-6.1-terra-2026-10-26</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3 Flash (Beta)</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3-flash-preview-2025-12-17</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.1 Flash Lite</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.1-flash-lite-2026-05-07</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.1 Pro (Beta)</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.1-pro-preview-2026-02-19</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.5 Flash</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.5-flash-2026-05-19</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">India, Japan, Netherlands, Singapore, United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">See <a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_gemini.htm&amp;release=264.0.0&amp;type=5" title="LLM requests for Gemini are routed to a Vertex AI (Google) model endpoint.">Geo-Aware Routing for Gemini</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.5 Flash Lite</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.5-flash-lite-2026-07-21</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.6 Flash</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.6-flash-2026-07-21 </td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.7 Flash</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.7-flash-2026-08-13</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 3.8 Flash</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-3.8-flash-2026-09-02</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 4 Argon</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-4-argon-2026-10-13</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Standard Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 ">European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 4 Carbon</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-4-carbon-2026-11-10</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Advanced Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 "> European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Model Provider" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e92 ">Vertex AI (Google)</td>

            <td data-label="Model Family" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e98 ">Gemini 4 Hydrogen</td>

            <td data-label="Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e104 ">gemini-4-hydrogen-2026-11-12</td>

            <td data-label="Usage Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e110 ">Basic Prompts</td>

            <td data-label="Model Regions" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e114 "> European Union (EU), United States</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d143916e121 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note All the Salesforce-managed models might not be available in your org.

- In Setup, a Salesforce admin can disable a model provider. See [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&release=264.0.0&type=5 "Choose which Large Language Model (LLM) providers to allow or not allow in your organization. When access to a model provider is turned on, you can use its language learning models (LLMs) in agents, prompt templates, APIs, and other features in generative AI solutions. Turn off a model provider to block access to its models in your org.").
- In AI Models, a Salesforce admin can hide an LLM configuration from being selected in Prompt Builder. See [Manage Large Language Model (LLM) Access by Hiding Configurations](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_mm_show_hide_models.htm&language=en_US).

For more details about these supported models, see [Supported Models](https://developer.salesforce.com/docs/ai/agentforce/guide/supported-models.html) in the Agentforce Developer Guide.

## Usage Types

Each model has an assigned usage type, which factors into billing for model usage.

For more details about Usage Type, see [Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&release=264.0.0&type=5 "Salesforce provides several options for how you pay for AI usage.").

## Inference Profiles

Some Anthropic models are accessible in particular AWS Regions only as a cross-region inference profile. Cross-region inference requests are kept within the AWS regions that are part of the geography where the request originates. For example, a request made within the United States to Claude Sonnet 4 is kept within the AWS Regions in the United States. A request made in Japan can be serviced by any of the destinations in the apac.anthropic.claude-sonnet-4-20250514-v1:0 inference profile.

For more information, see Amazon Bedrock documentation:

- [Models at a glance](https://docs.aws.amazon.com/bedrock/latest/userguide/model-cards.html)
- [Supported Regions and models for inference profiles](https://docs.aws.amazon.com/bedrock/latest/userguide/inference-profiles-support.html)

For routing for each Salesforce org region for Claude Sonnet 4, see [Geo-Aware Routing for Anthropic](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing_anthropic.htm&release=264.0.0&type=5 "LLM requests for Anthropic on AWS Bedrock are routed to the nearest AWS data center where a model endpoint is available.").

## Model Limits

For information about limits per model, such as requests per minute (RPM) and token limits, see [Large Language Model Limits](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_limits.htm&release=264.0.0&type=5 "Understand limits for supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Limits for each model include requests per minute and token limits.").

## Model Multimodal Support

For information about multimodel support (JPG, PNG, or PDF) per model, see [Large Language Model Multimodal Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_multimodal_support.htm&release=264.0.0&type=5 "Salesforce-managed models have different levels of support and limits for including JPG, PNG, or PDF files in a model request.").

## Beta Models

Beta models are new models from model providers that Salesforce is beta testing. Beta models typically have lower rate limits and may not be available in all regions. A beta model has (Beta) appended to its name. If beta models aren't turned on, they appear as (Disabled) in AI Models.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note This feature is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Before you can turn on beta generative AI models, you must turn on Data 360. Data 360 is automatically provisioned as soon as a Data Cloud license is added to your Salesforce org. See [Turn On Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_provision.htm&language=en_US).

To turn on beta generative AI models, go to Einstein Setup. After beta models are enabled, you can see them in AI Models and use them just like any Salesforce-managed model.

We recommend that you enable beta models in sandbox or development orgs only.

## Bring Your Own Large Language Model (BYOLLM)

The Einstein platform allows you to customize your AI experience by bringing in your own models to Salesforce. You can bring in your own model by using AI Models and write a prompt template in Prompt Builder, which you can then integrate into your own apps or an agent. Some common reasons companies want to use different models with Einstein include:

- Your company has an LLM fine-tuned to your data.
- You can use your Azure, Bedrock, OpenAI, or Vertex account.

BYOLLM supports many of the Salesforce-managed models and these additional models:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"> <col style="width:33.33333333333333%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Model Provider</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Model Family</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Notes</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic)</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude 3 Opus</td><td class="slds-cell-wrap" style="vertical-align:top;">Retired by Bedrock</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic)</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude 3 Sonnet</td><td class="slds-cell-wrap" style="vertical-align:top;">Retired by Bedrock</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic)</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude 3.5 Sonnet</td><td class="slds-cell-wrap" style="vertical-align:top;">Retired by Bedrock</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google)</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 1.5 Pro</td><td class="slds-cell-wrap" style="vertical-align:top;">Retired by Vertex AI</td></tr></tbody></table>

To use models and providers not listed on this page, see the [LLM Open Connector](https://opensource.salesforce.com/einstein-platform/about).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note For BYOLLM and LLM Open Connector, Salesforce uses a set of IP addresses to communicate with an LLM that you host yourself. If your security policy requires a strict network Access Control List (ACL), make sure to add to your allowlists the IP addresses in the BYO Models and Open Connector IP Addresses section of [Salesforce Core Services - IP Addresses and Domains to Allow](https://help.salesforce.com/s/articleView?id=000384438&type=1&language=en_US).

## Develop LLM Solutions with the Models API

Developers can use Models API to code custom solutions. See the [Models API Developer Guide](https://developer.salesforce.com/docs/ai/agentforce/guide/models-api.html).

## Sustainability

Sustainability is a core value at Salesforce. Selecting the appropriate model is one of the most effective ways to reduce energy consumption, water usage, and carbon emissions. Compare the environmental impact of these models by using the relative Sustainability Score in the bottom-right section of the [Agentic Benchmark](https://www.salesforceairesearch.com/crm-benchmark) page on the AI Research site. For more details on Salesforce's approach to AI sustainability, see [Sustainability at Salesforce](https://www.salesforce.com/company/sustainability/).

## Deprecated Models

Model deprecation is the process by which a model provider gradually phases out a model, usually in favor of a new and improved model. A deprecated model may reroute to a preferred model to ensure continuity of service. To learn more, see [Prepare for Model Deprecation and Rerouting](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_deprecation_rerouting.htm&release=264.0.0&type=5 "This document provides guidance on retesting Salesforce AI implementations during model deprecation and rerouting. Deprecation and rerouting are considered temporary. If your model is in one of these states, consider switching to a new model.").

We recommend that you start migrating your applications as soon as the deprecation is announced. During migration, update and test each part of your application with the replacement model that we recommend.

These models are deprecated or rerouted.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:25%"> <col style="width:25%"> <col style="width:25%"> <col style="width:25%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Deprecated Model</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Recommended Replacement</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Deprecated Date</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Reroute Date</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">GPT-5</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT-5.6 Sol</td><td class="slds-cell-wrap" style="vertical-align:top;">December 11, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">December 11, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">GPT-5 Mini</td><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Koa Express</td><td class="slds-cell-wrap" style="vertical-align:top;">December 11, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">December 11, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">O3</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 5.6 Sol</td><td class="slds-cell-wrap" style="vertical-align:top;">November 19, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">November 19, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">O4 Mini</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 5.6 Terra</td><td class="slds-cell-wrap" style="vertical-align:top;">October 26, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Oct 26, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 2.5 Flash</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.5 Flash</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 2.5 Flash-Lite</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.5 Flash-Lite</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 2.5 Pro</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.5 Flash</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">October 20, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic) Claude 4 Sonnet</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude Sonnet 4.6</td><td class="slds-cell-wrap" style="vertical-align:top;">May 4, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">May 26, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 3 Pro (Beta)</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.1 Pro (Beta)</td><td class="slds-cell-wrap" style="vertical-align:top;">Mar 23, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">N/A. Retired on Apr 23, 2026.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic) Claude 3.7 Sonnet</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude Sonnet 4.5</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 6, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 26, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bedrock (Anthropic) Claude 3 Haiku</td><td class="slds-cell-wrap" style="vertical-align:top;">Claude Haiku 4.5</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 6, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 26, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 2.0 Flash</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.5 Flash</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 20, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 20, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Vertex AI (Google) Gemini 2.0 Flash-Lite</td><td class="slds-cell-wrap" style="vertical-align:top;">Gemini 3.5 Flash Lite</td><td class="slds-cell-wrap" style="vertical-align:top;">Jan 20, 2026</td><td class="slds-cell-wrap" style="vertical-align:top;">Feb 20, 2026</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Azure OpenAI GPT 3.5 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 16, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Jul 16, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OpenAI GPT 3.5 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni Mini</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 16, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Jul 16, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OpenAI GPT 4</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 2, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 30, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OpenAI GPT 4 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni</td><td class="slds-cell-wrap" style="vertical-align:top;">May 6, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 30, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OpenAI GPT 4 32k</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 6, 2024</td><td class="slds-cell-wrap" style="vertical-align:top;">Jun 6, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Azure OpenAI GPT 4 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 4 Omni</td><td class="slds-cell-wrap" style="vertical-align:top;">April 7, 2025</td><td class="slds-cell-wrap" style="vertical-align:top;">May 1, 2025</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Azure OpenAI GPT 3.5 Turbo 16k</td><td class="slds-cell-wrap" style="vertical-align:top;">Azure OpenAI GPT 3.5 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 6, 2023</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 13, 2024</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">OpenAI GPT 3.5 Turbo 16k</td><td class="slds-cell-wrap" style="vertical-align:top;">GPT 3.5 Turbo</td><td class="slds-cell-wrap" style="vertical-align:top;">Nov 6, 2023</td><td class="slds-cell-wrap" style="vertical-align:top;">Sep 13, 2024</td></tr></tbody></table>

## Rerouted Models

These models are rerouted.

   
| **Model Provider** | **Model Family** | **Version** | **Rerouted To** |
| --- | --- | --- | --- |
| OpenAI and Azure OpenAI | GPT-5 | gpt-5-2025-08-07 | GPT 5.6 Sol |
| OpenAI and Azure OpenAI | GPT-5 Mini | gpt-5-mini-2025-08-07 | Salesforce Koa Express |
| OpenAI and Azure OpenAI | O3 | o3-2025-04-16 | GPT 5.6 Sol |
| OpenAI and Azure OpenAI | O4 Mini | o4-mini-2025-04-16 | GPT 5.6 Terra |
| Azure OpenAI | GPT-3.5 Turbo | gpt-3.5-turbo-0613 | GPT 4 Omni Mini |
| Azure OpenAI | GPT-3.5 Turbo 16K | gpt-35-turbo-16k-0613 | GPT 4 Omni Mini |
| Azure OpenAI | GPT-4 Turbo | gpt-4-1106-Preview | GPT 4 Omni |
| Bedrock (Anthropic) | Claude 3 Haiku | claude-3-haiku-20240307 | Claude Haiku 4.5 |
| Bedrock (Anthropic) | Claude 3.7 Sonnet | claude-3-7-sonnet-20250219 | Claude Sonnet 4.5 |
| Bedrock (Anthropic) | Claude Sonnet 4 | claude-sonnet-4-20250514 | Claude Sonnet 4.6 |
| OpenAI | GPT-3.5 Turbo | gpt-3.5-turbo-0125 | OpenAI GPT 4 Omni Mini |
| OpenAI | GPT-3.5 Turbo 16K | gpt-3.5-turbo-16k | OpenAI GPT 4 Omni Mini |
| OpenAI | GPT-4 | gpt-4-0613 | GPT 4 Omni |
| OpenAI | GPT-4 32K | gpt-4-32k-0613 | GPT 4 Omni |
| OpenAI | GPT-4 Turbo | gpt-4-0125-preview | GPT 4 Omni |
| Vertex AI (Google) | Gemini 2.5 Pro | gemini-2.5-pro-2025-06-17 | Gemini 3.5 Flash |
| Vertex AI (Google) | Gemini 2.5 Flash | gemini-2.5-flash-2025-06-17 | Gemini 3.5 Flash |
| Vertex AI (Google) | Gemini 2.5 Flash-Lite | gemini-2.5-flash-lite-2025-07-22 | Gemini 3.5 Flash-Lite |
| Vertex AI (Google) | Gemini 2.0 Flash | gemini-2.0-flash-001 | Gemini 3.5 Flash |
| Vertex AI (Google) | Gemini 2.0 Flash Lite | gemini-2.0-flash-lite-001 | Gemini 3.5 Flash-Lite |

## Announcing New and Deprecated Models

New model announcements and model deprecation announcements are part of the monthly [Einstein Platform release notes](https://help.salesforce.com/s/articleView?id=release-notes.salesforce_release_notes.htm&language=en_US).

- **[Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&release=264.0.0&type=5)**  
    Choose which Large Language Model (LLM) providers to allow or not allow in your organization. When access to a model provider is turned on, you can use its language learning models (LLMs) in agents, prompt templates, APIs, and other features in generative AI solutions. Turn off a model provider to block access to its models in your org.
- **[Prepare for Model Deprecation and Rerouting](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_deprecation_rerouting.htm&release=264.0.0&type=5)**  
    This document provides guidance on retesting Salesforce AI implementations during model deprecation and rerouting. Deprecation and rerouting are considered temporary. If your model is in one of these states, consider switching to a new model.
- **[Large Language Model Multimodal Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_multimodal_support.htm&release=264.0.0&type=5)**  
    Salesforce-managed models have different levels of support and limits for including JPG, PNG, or PDF files in a model request.
- **[Large Language Model Limits](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_limits.htm&release=264.0.0&type=5)**  
    Understand limits for supported large language models (LLMs) from multiple providers for embedded features, such as Prompt Builder. Limits for each model include requests per minute and token limits.
- **[Salesforce-Owned Models](https://help.salesforce.com/s/articleView?id=ai.generative_ai_llm_salesforce_owned.htm&release=264.0.0&type=5)**  
    Salesforce AI Research creates, trains, and fine tunes models to address specific Salesforce use cases. These models are hosted on AWS within the Salesforce Trust Boundary.
- **[Batch Models](https://help.salesforce.com/s/articleView?id=ai.generative_ai_batch_models.htm&release=264.0.0&type=5)**  
    Use Prompt Template Batch Processing to generate large quantities of responses for prompt templates asynchronously.

#### See Also

- [Bring Your Own Large Language Model](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_foundation_models.htm&language=en_US)
- [Select Agentforce Model Option](https://help.salesforce.com/s/articleView?id=ai.agent_setup_select_model_provider.htm&release=264.0.0&type=5 "We recommend using the Salesforce Default model option for Agentforce, which enables Salesforce to select the best model mix for agent accuracy and performance. But you can choose an AWS-Hosted or Google Gemini model option instead.")