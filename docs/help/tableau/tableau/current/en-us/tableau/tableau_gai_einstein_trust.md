---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0414b513ebe0e5a504fedc71be1b05eddf282e7cb8bbd922db90dcc306331c6
title: AI in Tableau and Trust
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/en-us/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a34071ab37dc4e026fe3bab3c808f276a137dfcfbbdb4c4fadfb91f9aaa0d0b7
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Skip to main content](#main-content)

# AI in Tableau and Trust

> [!WARNING]
> 
> As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

It’s important that your data stays safe while you innovate with new technology. With AI in Tableau, we keep Trust as the #1 value, and we strive to make sure your data is secure while also creating experiences that are accurate and safe.

Starting in version 2025.3, you’ll be able to use Tableau Agent in Tableau Server. Tableau Agent in Tableau Server requires you to connect to your own Large Language Model (LLM) provider such as OpenAI or Azure OpenAI (version 2026.2 and later), or a model of your choice using a custom gateway (version 2026.3 and later).

When you use your own LLM provider, your requests won't go through the Einstein Trust Layer or use Salesforce’s Large Language Model (LLM) provider agreements. All data handling, including PII protection, is governed by your own provider and any provisions you have set up. For more information, see [Turn on AI in Your Tableau Server Site.](https://help.tableau.com/current/server/en-us/sites_gai_server.htm)

The content in this topic primarily focuses on using AI in Tableau features in Tableau Cloud. Any content related to using AI in Tableau features in Tableau Server is mentioned specifically.

## AI in Tableau and your data

In Tableau Cloud, to keep your data secure, Salesforce has agreements in place with Large Language Model (LLM) providers, like Azure OpenAI and Anthropic models on AWS Bedrock. Organizations can leverage generative AI capabilities without their private data being used to train the LLM.

In Tableau Server, you will connect to your own LLM provider directly using your own API key or through a custom gateway (version 2026.3 and later). Ensure your LLM provider agreement and related settings comply with your organization's data security policies. For more information, see [Turn on AI in our Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

## Trusted generative AI

_Applies to Tableau Cloud only_

Salesforce’s Einstein generative AI solutions are designed, developed, and delivered based on five principles for trusted generative AI.

- **Accuracy**: We prioritize accuracy, precision, and recall in our models, and we back our model outputs up with explanations and sources whenever possible. We recommend that a human check model output before sharing with end users.
- **Safety**: We work to detect and mitigate bias, toxicity, and harmful outputs from models used in our products through industry-leading detection and mitigation techniques.
- **Transparency**: We ensure that our models and features respect data provenance and are grounded in your data whenever possible.
- **Empowerment**: We believe our products should augment people’s capabilities and make them more efficient and purposeful in their work.
- **Sustainability**: We strive towards building right-sized models that prioritize accuracy and reduce our carbon footprint.

To learn more about trusted AI, see [Salesforce Research: Trusted AI](https://www.salesforceairesearch.com/trusted-ai)

## Data Masking and Privacy in Tableau Agent

_Applies to Tableau Cloud and Tableau Desktop_

When connected to Tableau Cloud, your data remains protected by the following Einstein Trust Layer controls:

- **Zero-data retention**: Prompts, metadata, data samples, and generated outputs are never retained by third-party model providers (such as Anthropic on AWS Bedrock) or used to train foundation models.
- **Strict permission enforcement**: Tableau Agent respects existing Tableau user permissions, row-level security (RLS), and data source filters. It can only access data the running user is authorized to see.
- **Geo-aware routing**: Requests routed through the Einstein LLM Gateway are directed to approved regional endpoints to support regional data residency.

If you choose to turn on Large Language Model Data Masking and set the PII masking options for your organization, this option will be respected. However, this can reduce the accuracy and usefulness of Tableau Agent responses because masked entity names, filter values, and numeric identifiers are hidden from the model during query and calculation generation.

Turning on data masking also adds processing latency and limits models to a 65,536-token context window, and does not mask PII contained in dashboard images. For more information, see [The Einstein Trust Layer](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) and [Data Masking Limitations in Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&type=5) in the Salesforce help.

## AI in Tableau supported languages and locales

AI in Tableau features support English (en\_US). Starting in version 2025.1 (February release) a subset of additional languages are supported for Tableau Agent and Tableau Pulse in the feature areas listed in this section. Currently, generative AI in Tableau Catalog and Tableau Agent in Dashboards Q&A capability supports only English (en\_US).

- Tableau Pulse Insight Summaries and better semantic matching for Ask Q&A
- Tableau Agent in Pulse (2025.2 and later)
- Tableau Agent in Tableau Prep Web Authoring
- Tableau Agent in Tableau Prep Builder (2025.2 and later)
- Tableau Agent in Viz Authoring
- Tableau Agent in Dashboards - Overview and Insights (Tableau Cloud version 2026.2.4 and later)
- Tableau Agent in Tableau Desktop

### PII, data security, and multi-language support

If PII data masking is turned on, PII support may vary depending on whether you use Tableau Agent in Tableau Cloud or Tableau Server.

#### Tableau Cloud

The Einstein Trust Layer is designed with regional and language-specific PII patterns in mind.

**Note**: Tableau Agent features that use Anthropic models on AWS Bedrock, through the Einstein LLM Gateway will have PII masking turned off by default. For information about which features use this model, see [AI in Tableau Features](https://help.tableau.com/current/tableau/en-us/tableau_gai_solutions.htm).

AI in Tableau features when connected to Tableau Cloud inherit the Einstein Trust Layer and security controls for supported languages. Some languages may not fully support pattern-based data masking, toxicity detection, or audit and feedback data.

For more information about the data types supported and toxicity detection available by language, as well as the types of audit data collected for generative AI, see [Einstein Trust Layer Region and Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Generative AI Audit and Feedback Data](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5), and [Large Language Model Data Masking](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) in the Salesforce help.

#### Tableau Server (version 2025.3 and later)

AI in Tableau features when connected to Tableau Server don't go through the Einstein Trust Layer. Instead, your requests are sent to your own LLM provider, either directly or through a custom gateway. This includes PII masking for different languages. You're responsible for ensuring that their service and your agreement can effectively detect and protect PII across the languages that Tableau Agent supports.

Row-level security with data source filters is respected.

For more information, see [Turn on AI in our Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

### Languages and locales by feature area

When using Tableau Agent in Tableau Cloud or Tableau Server (version 2025.3 and later), the language used in the generative AI response is based on the Language set in your My Account Settings. If the setting in your My Account Settings is set to Unspecified, the browser language setting is used instead.

When using Tableau Agent in Tableau Desktop and Tableau Prep Builder, the language used in the generative AI response is based on the language selected in the Help > Choose Language menu.

The following languages are currently supported.

#### Tableau Pulse Insight Summaries and Tableau Agent in Pulse

**Note**: Einstein Trust Layer masking supports 6 core languages; others may reduce response quality. Metric names stay in their original language. Input language detection may vary in unsupported locales.

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>Language</b></td><td><b>Code</b></td></tr><tr><td>Chinese (Simplified)</td><td>zh_CN</td></tr><tr><td>Chinese (Traditional)</td><td>zh_TW</td></tr><tr><td>Dutch</td><td>nl_NL</td></tr><tr><td>English (United Kingdom)</td><td>en_GB</td></tr><tr><td>English (United States)</td><td>en_US</td></tr><tr><td>French (Canada)</td><td>fr_CA</td></tr><tr><td>French (France)</td><td>fr_FR</td></tr><tr><td>German</td><td>de_DE</td></tr><tr><td>Italian</td><td>it_IT</td></tr><tr><td>Japanese</td><td>ja_JP</td></tr><tr><td>Korean</td><td>ko_KR</td></tr><tr><td>Portuguese (Brazil)</td><td>pt_BR</td></tr><tr><td>Spanish</td><td>es_ES</td></tr><tr><td>Swedish</td><td>sv_SE</td></tr><tr><td>Thai</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep Web Authoring

**Note**: Pattern-based data masking and toxicity detection not currently supported for French (Canada), Korean, and Portuguese.

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>Language</b></td><td><b>Code</b></td></tr><tr><td>Chinese (Simplified) Available starting in 2025.3</td><td>zh_CN</td></tr><tr><td>Chinese (Traditional) Available starting in 2025.3</td><td>zh_TW</td></tr><tr><td>Dutch (available starting in 2025.3)</td><td>nl_NL</td></tr><tr><td>English (United Kingdom)</td><td>en_GB</td></tr><tr><td>English (United States)</td><td>en_US</td></tr><tr><td>French (Canada) Available starting in 2025.2</td><td>fr_CA</td></tr><tr><td>French (France)</td><td>fr_FR</td></tr><tr><td>German</td><td>de_DE</td></tr><tr><td>Italian</td><td>it_IT</td></tr><tr><td>Japanese</td><td>ja_JP</td></tr><tr><td>Korean (available starting in 2025.2)</td><td>ko_KR</td></tr><tr><td>Portuguese (Brazil)</td><td>pt_BR</td></tr><tr><td>Spanish</td><td>es_ES</td></tr><tr><td>Swedish (available starting in 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (available starting in 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep Builder

Tableau Agent in Tableau Prep Builder is available starting in version 2025.2

**Note**: Pattern-based data masking and toxicity detection not currently supported for French (Canada), Korean, and Portuguese.

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>Language</b></td><td><b>Code</b></td></tr><tr><td>Chinese (Simplified) Available starting in 2025.3</td><td>zh_CN</td></tr><tr><td>Chinese (Traditional) Available starting in 2025.3</td><td>zh_TW</td></tr><tr><td>Dutch (available starting in 2025.3)</td><td>nl_NL</td></tr><tr><td>English (United Kingdom)</td><td>en_GB</td></tr><tr><td>English (United States)</td><td>en_US</td></tr><tr><td>French (Canada) Available starting in 2025.2</td><td>fr_CA</td></tr><tr><td>French (France)</td><td>fr_FR</td></tr><tr><td>German</td><td>de_DE</td></tr><tr><td>Italian</td><td>it_IT</td></tr><tr><td>Japanese</td><td>ja_JP</td></tr><tr><td>Korean (available starting in 2025.2)</td><td>ko_KR</td></tr><tr><td>Portuguese (Brazil)</td><td>pt_BR</td></tr><tr><td>Spanish</td><td>es_ES</td></tr><tr><td>Swedish (available starting in 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (available starting in 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Web Authoring and Dashboard Overview and Insights

**Note**: Pattern-based data masking and toxicity detection not currently supported for French (Canada), Korean, and Portuguese.

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>Language</b></td><td><b>Code</b></td></tr><tr><td>Chinese (Simplified) Available starting in 2025.3</td><td>zh_CN</td></tr><tr><td>Chinese (Traditional) Available starting in 2025.3</td><td>zh_TW</td></tr><tr><td>Dutch (available starting in 2025.3)</td><td>nl_NL</td></tr><tr><td>English (United Kingdom)</td><td>en_GB</td></tr><tr><td>English (United States)</td><td>en_US</td></tr><tr><td>French (Canada) Available starting in 2025.2</td><td>fr_CA</td></tr><tr><td>French (France)</td><td>fr_FR</td></tr><tr><td>German</td><td>de_DE</td></tr><tr><td>Italian</td><td>it_IT</td></tr><tr><td>Japanese</td><td>ja_JP</td></tr><tr><td>Korean (available starting in 2025.2)</td><td>ko_KR</td></tr><tr><td>Portuguese (Brazil)</td><td>pt_BR</td></tr><tr><td>Spanish</td><td>es_ES</td></tr><tr><td>Swedish (available starting in 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (available starting in 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Desktop

**Note**: Pattern-based data masking and toxicity detection not currently supported for French (Canada), Korean, and Portuguese.

<table style="width: 100%;" class="table--plain"><colgroup><col> <col></colgroup><tbody><tr><td><b>Language</b></td><td><b>Code</b></td></tr><tr><td>Chinese (Simplified) Available starting in 2025.3</td><td>zh_CN</td></tr><tr><td>Chinese (Traditional) Available starting in 2025.3</td><td>zh_TW</td></tr><tr><td>Dutch (available starting in 2025.3)</td><td>nl_NL</td></tr><tr><td>English (United Kingdom)</td><td>en_GB</td></tr><tr><td>English (United States)</td><td>en_US</td></tr><tr><td>French (Canada) Available starting in 2025.2</td><td>fr_CA</td></tr><tr><td>French (France)</td><td>fr_FR</td></tr><tr><td>German</td><td>de_DE</td></tr><tr><td>Italian</td><td>it_IT</td></tr><tr><td>Japanese</td><td>ja_JP</td></tr><tr><td>Korean (available starting in 2025.2)</td><td>ko_KR</td></tr><tr><td>Portuguese (Brazil)</td><td>pt_BR</td></tr><tr><td>Spanish</td><td>es_ES</td></tr><tr><td>Swedish (available starting in 2025.3)</td><td>sv_SE</td></tr><tr><td>Thai (available starting in 2025.3)</td><td>th_TH</td></tr></tbody></table>

## LLM selection and Geo-aware LLM request routing

_Applies to Tableau Cloud only_

Tableau Agent doesn't support the selection of a Salesforce-managed Large Language Model (LLM). Instead, Tableau tests and selects the best model to use; based on performance, accuracy, and cost.

The models used by Tableau Agent support geo-aware routing through the Einstein generative AI platform. Proximity to the nearest Azure OpenAI instance is determined by the Data Cloud region for your connected Salesforce org. If a model isn’t available in your Data Cloud region, or if there isn't enough available capacity, then the requests are routed to the US region.

For information about which specific LLM models are currently being used in your version of Tableau Agent, see [AI in Tableau and Data Usage](https://help.tableau.com/current/tableau/en-us/tableau_gai_data.htm). For more information about Geo-aware LLM request routing, see [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) and [Routing for Geo Aware models](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) in the Salesforce help.

## The Einstein Trust Layer in action

_Applies to Tableau Cloud only_

AI in Tableau in Tableau Cloud is powered by Einstein AI and inherits the Einstein Trust Layer and security controls.

### Tableau Pulse

Insight summaries are grounded using templated insights and values calculated using deterministic statistical models. Tableau Pulse is also based on a metric layer that provides a bounded, safe space for insights to be detected. Tableau Pulse uses generative AI to enhance and synthesize the language of the insights generated by Tableau. The result is summarized insights in easy to understand language that the user can quickly engage with.

Better semantic matching for Ask Q&A enhances semantic matching for any language. Questions and insights text are sent to OpenAI as part of the process for calculating semantic matching. All calls to OpenAI go through the Einstein Trust Layer.

Tableau Agent in Pulse uses statistical algorithms to examine grouped metrics and surface insights that are relevant, interesting, and worth investigating. Tableau Agent in Pulse uses generative AI to generate intuitive key insights, relevant visualizations, source references, and suggested follow-up questions. Because it is powered by AI in Tableau, you can ask questions in your own words to get answers in natural language about your data.

Tableau Agent in Pulse supports multilingual questions and responses, aligned with Tableau Cloud supported languages. Suggested questions, follow-up questions, and insight briefs adapt to the site’s language setting. Tableau Agent in Pulse detects the input language as users ask questions and seamlessly returns LLM responses in that language—even if it differs from the site or data language. Metric names and filters always remain in their original, authored language for clarity and consistency.

**Note**: Einstein Trust Layer masking supports 6 core languages; others may reduce response quality. Metric names stay in original language. Input language detection may vary in unsupported locales.

Tableau Agent in Pulse, through the Einstein Trust Layer, uses advanced pattern matching and machine learning techniques to detect sensitive data in prompts. Personally Identifiable Information (PII) such as names and email addresses are automatically masked using machine learning. For best results, consider structuring your data with clear entity identifiers and consistent field labels to minimize ambiguity and ensure accurate results when masking is applied.

### Tableau Agent

**Note**: When it comes to handling your data, there are a few differences depending on if you're using Tableau Agent with Tableau Cloud, or with Tableau Server. For more information, see [Tableau Agent in action in Tableau Server (version 2025.3 and later)](#Tableau). Whichever connection you're using, the result from the LLM is a viz, a calculation, a Prep flow plan, or an asset description ready for you to review.

To enable Tableau Agent to return a viz, analyze a dashboard, create or explain a calculation, clean and transform or make cleaning suggestions for a flow, or suggest an asset description, we first need to ground Tableau Agent in your data.

When you launch Tableau Agent, we query the data source that you're connected to and create a summary that includes field metadata such as field captions, field descriptions from comments (first 150 characters) in Tableau Desktop or from Tableau Catalog, data roles, and data types. It also samples up to 1000 unique field values if the data type is string (text). This summary is sent to the Large Language Model (LLM) to create vector embeddings so that Tableau Agent can understand the context of your data. The summary creation happens within Tableau and the summary context data is forgotten by the LLM as soon as the vector embeddings are created.

Starting in version 2026.3.1, to improve responses for Dashboard Q&A, when you launch Tableau Agent, it will automatically sample your data. For more information, see [Dashboard Q&A](https://help.tableau.com/current/pro/desktop/en-us/dashboard-narratives.htm#dashboard-qa).

When you type a question or request into the conversation pane, a combined prompt consisting of the user's input, metadata describing the current state of the viz (web authoring), or Tableau Prep flow, and historical context from the conversation pane flow through the Einstein Trust Layer to the LLM.

If you are using Tableau Agent in Tableau Cloud, the prompt flows through the Einstein Trust Layer to the LLM.

The Einstein Trust Layer can be used to mask Personally Identifying Information (PII) using pattern-based data masking before it is sent to the LLM. If this feature is turned on, using machine learning and pattern matching techniques, PII in prompts are replaced with generic tokens and then unmasked with original values in the response. For more information about PII masking see [Einstein Trust Layer Region Language Support](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) in the Salesforce help.

The response flows back through the Einstein Trust Layer to check for toxicity and unmask any masked data. Due to our zero data retention policies in place with our third-party LLM providers, any data sent to the LLM isn’t retained and is deleted after a response is sent back.

Techniques like this ensure our products adopt generative AI in a trusted manner. At the same time, your customer data isn’t used to train any global model.

Want to learn more about the Einstein Trust Layer? See [Einstein Trust layer: Designed for Trust](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) in the Salesforce help, or take the [Einstein Trust Layer](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) module on Salesforce Trailhead.

## Tableau Agent in action in Tableau Server (version 2025.3 and later)

**Note**: Tableau Agent in Tableau Server is available for viz authoring and Tableau Prep data preparation features. Starting in version 2026.3, Tableau Agent in Dashboards is available in Beta with Tableau Server+.

If you're using Tableau Agent in Tableau Server, you'll be using your organization’s LLM provider such as OpenAI or Azure OpenAI (available starting in Tableau Server version 2026.2). Starting in version 2026.3, you can also connect to a custom gateway to use any model.

When you type a question or ask for something in the conversation pane, the prompt doesn’t use the Einstein Trust Layer. This means that Tableau's built-in features to hide personal information and manage data won't work. Instead, Tableau sends your user question and a small random sample of values per field to your LLM account.

You are responsible for any data protection or PII masking that occurs on your provider's side. Ensure your own LLM provider agreement and related settings follow your organization's data security policies.

For more information, see [Turn on AI in our Tableau Server Site](https://help.tableau.com/current/server/en-us/sites_gai_server.htm).

## Tableau Agent in action in Tableau Studio

**Note**: Tableau Agent in Tableau Studio requires Tableau Desktop version 2026.3.1 or later, a Creator or higher site permission, and for you to be signed in to a Tableau site with an eligible license. For more information, see [Use Tableau Agent for Tableau Studio.](https://help.tableau.com/current/pro/desktop/en-us/tableau-studio-agent.htm)  
How your data is handled depends on whether you sign in to a Tableau Cloud or Tableau Server site. Whichever you use, the result from the LLM is something for you to review, such as a viz, a calculation, or an extension.

### Ground Tableau Agent in your data

When you connect to a data source and open Tableau Agent, Tableau Studio queries the data source and creates a summary. The summary is sent to the LLM to create vector embeddings, so that Tableau Agent understands the context of your data. The LLM forgets the summary as soon as the embeddings are created.

### Send a request

When you enter a request in the Tableau Agent window, Tableau Studio combines your input, metadata about the current state of your workbook, and the earlier messages in the conversation into one prompt.

- **Tableau Cloud:** The prompt flows through the Einstein Trust Layer to the LLM. If you’re connected to a configured Salesforce org, the Einstein Trust Layer masks PII using pattern-based data masking before the prompt is sent (if this feature is turned on), and unmasks it in the response. The LLM doesn’t retain your data, and your data isn’t used to train global models.
- Tableau Server: The prompt doesn’t use the Einstein Trust Layer. Tableau Studio sends your request and a small random sample of values per field directly to your organization’s LLM provider. PII protection, data retention, and security are governed by your agreement with that provider.

If you use the default Tableau Agent setup without connecting a custom Salesforce org, you’re connected to a shared Salesforce org that has the Einstein Trust Layer pre-enabled.

### Information stored on your computer

Tableau Agent saves chat history and remembers details such as your preferences. Memories are saved in My Tableau Repository/Tableau Agent/.memories.

### Review the results

Review everything Tableau Agent creates before you use or share it. Editing a message in the chat doesn’t undo changes to your workbook. To revert them, use Undo.

## Reviewing generative AI outputs

AI in Tableau is a tool that can help you quickly discover insights, make smarter business decisions, and be more productive. This technology isn’t a replacement for human judgment. You’re ultimately responsible for any LLM-generated outputs you incorporate into your data analysis and share with your users.

Whether it’s suggesting steps or generating calculations to use in a Tableau Prep flow, summarizing insights for metrics you follow, creating visualizations for you from your data, or drafting descriptions for your data assets, it’s important to always verify that the LLM output is accurate and appropriate.

Focus on the accuracy and safety of the content before you incorporate it into your flows, visualizations, and analysis.

- **Accuracy**: Generative AI can sometimes “hallucinate”—fabricate output that isn’t grounded in fact or existing sources. Before you incorporate any suggestions, check to make sure that key details are correct. For example, is the proposed syntax for a calculation supported by Tableau?
- **Bias and Toxicity**: Because AI is created by humans and trained on data created by humans, it can also contain bias against historically marginalized groups. Rarely, some outputs can contain harmful language. Check your outputs to make sure they’re appropriate for your users.
- **Prepare your data**: Get the most out of Tableau Agent by optimizing your data for AI. Apply these [best practices](https://help.tableau.com/current/online/en-us/web_author_einstein_best_practice.htm) or to help Tableau Agent in Dashboards understand your business, you can upload Business Preferences to your workbooks. If you are using Tableau Knowledge, Tableau Agent in Dashboards can also use global business preferences when processing and answering user requests. For more information see [Improve response quality for Dashboard Q&A](https://help.tableau.com/current/pro/desktop/en-us/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) and [About Tableau Knowledge](https://help.tableau.com/current/online/en-us/tableau_knowledge_about.htm).

If the output doesn’t meet your standards or business needs, you don’t have to use it. Some features allow you to edit the response directly before applying it to your data, and you can also try starting over to generate another output. To help us improve the output, let us know what was wrong by using the thumbs up and thumbs down buttons where available and provide feedback.