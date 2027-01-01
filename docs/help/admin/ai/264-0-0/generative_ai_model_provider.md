---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: accbe0a26eacaae5e6d406ab31e428db414d89023987990caeae3af99bec4c5a
title: Manage Model Provider Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_model_provider.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f09c7307f949134e69c63af9e753c16bea3165962d2974a1de4773bf0b835eb
description: Choose which Large Language Model (LLM) providers to allow or not allow in your organization. When access to a model provider is turned on, you can use its language learning models (LLMs) in agents, prompt templates, APIs, and other features in generative AI solutions. Turn off a model provider to block access to its models in your org.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Manage Model Provider Access

Choose which Large Language Model (LLM) providers to allow or not allow in your organization. When access to a model provider is turned on, you can use its language learning models (LLMs) in agents, prompt templates, APIs, and other features in generative AI solutions. Turn off a model provider to block access to its models in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Cloud in <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Einstein generative AI is available in Lightning Experience. Setup for Einstein generative AI is available in Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43845e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43845e86 ">To change model provider access:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43845e86 ">Admin permissions</td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_warning.png)

Warning Turning off a model provider can stop Agentforce agents, prompt templates, and other generative AI features that use its models from running. Be sure to test and verify AI-enabled functionality in a sandbox org before you deploy it into production. Affected components can include (but aren’t limited to):

- Agentforce Agents
- Agent Actions
- Agentforce Testing Center
- Prompt templates
- APIs
- Email Summaries
- Knowledge Generation
- Service Replies
- Generative Campaigns
- Sales Summaries
- Agentforce API
- Agentforce Vibes Extension
- Salesforce features that access LLMs

To manage model provider access:

1. From Setup, in the Quick Find box, enter Einstein Setup.
2. Turn on Einstein if it’s not already turned on.
3. Scroll down to **Configure Model Providers**.
    
    ![List of model providers to turn on or off.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/generative_ai/images/generative_ai_model_provider.png)
4. Selectively turn on or off model providers.
    
    Usually, model providers are enabled by default. For Amazon Bedrock, currently only Anthropic and Amazon models are affected.
5. If you turn off access for a model provider, you’re warned that disabling access stops affected components from running. Confirm your selection.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_important.png)
    
    Important It can take up to ten (10) minutes for model provider disablement to take effect.