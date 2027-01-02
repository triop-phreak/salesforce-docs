---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c640024c38de1ceaf88994debe47ce8fbf3307deb5378144890f1338b1528204
title: IDP Overview
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/idp/index.md
canonical_url: https://docs.mulesoft.com/idp/
source_site: docs.mulesoft.com
content_type: documentation
content_hash: df1ed5d7466ad8c6fbc7fb46116677df9d342c02998b1bbbc6c31be263c301a0
description: MuleSoft Documentation Site
products:
  - IDP
latest: true
---
---
product: IDP
---

# IDP Overview

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

MuleSoft Intelligent Document Processing (IDP) enables you to read invoices, purchase orders, and
other unstructured or semi-structured documents and then analyze and refine the extracted content
using AI capabilities to create a structured response. IDP supports multimodal large language models
(LLMs), which can interpret text and images.

With the simple IDP interface, you can create and publish document actions as APIs to use for
further integration with RPA, Mule applications, and other systems, without subscribing to external
services.

A _document action_ is a multi-step process that uses multiple AI engines to scan a document, filter
out fields, and return a structured response as a JSON object. Each document action defines the
types of documents it expects as input, the fields to extract, and the fields to filter out from the
response.

Configure prompts to extract specific data from a document using questions in natural language, for
example:

- What is the subtotal amount?

- What is the grand total?

- When is the due date?

- What is the highest price?

The confidence score represents the probability that IDP has properly extracted the value from a
document. For example, a confidence score of 100% means that IDP extracted the value with total
accuracy. However, a confidence score of 75% means that there’s a 25% chance that the extracted
value is not correct.

Each processed document shows a confidence score for each extracted field. When this value is lower
than the defined threshold, IDP sends the document for review by a human to verify the accuracy of
the extracted values. You can add single reviewers or teams to each document action.

For an introduction to IDP, see our Trailhead badge,
[MuleSoft IDP Basics](https://trailhead.salesforce.com/content/learn/modules/mulesoft-idp-basics)
(login required). Sign up if you don’t have a Trailhead account.

Processing documents consumes Automation Credits. IDP charges Automation Credits per execution,
based on the number of pages in the submitted document, regardless of whether the document was
previously processed. See
[Automation Credits Usage and Rates](https://docs.mulesoft.com/usage-home/automation-credits-usage-and-rates) for details.

> [!IMPORTANT] Resubmitting the same document, retrying a failed or partially failed execution, and
> reprocessing a document all create a new execution. Each of these executions consumes Automation
> Credits in full. IDP doesn’t deduplicate submissions or discount credits for documents that were
> already processed.

## Analyze Documents With Custom User-Defined Schemas

Analyze any type of document and fully customize the output structure by creating a Generic document
action and enabling **Customize Schema**. You can define fields and tables in the output structure
and configure instructions for Einstein to analyze the document and extract the data for each field.

Einstein supports these predictive models:

- OpenAI’s `GPT-4o (gpt-4o)` LLM

- OpenAI’s `GPT-4o Mini (gpt-4o-mini)` LLM

- OpenAI’s `GPT-5.1` LLM

- OpenAI’s `GPT-5.2` LLM

- Google’s `GEMINI-3.5 Flash` LLM

- Anthropic’s `Claude Sonnet 4.6` LLM

- Anthropic’s `Claude Opus 4.6` LLM

> [!WARNING] **Einstein OpenAI GPT-4o and Einstein OpenAI GPT-4o Mini retire January 31, 2027**.
>
> To prevent service interruption, migrate actions to a supported model by January 31, 2027.

Einstein accesses these models through the Salesforce Einstein Trust layer, which is part of the
Salesforce Einstein platform.

Select the model to use during document analysis by clicking **Settings** in the document action
editor.

> [!NOTE] Document actions created before February 5th support only OpenAI’s
> `GPT-4o (gpt-4o-2024-05-13)`. To enable model selection and the new models, create a new document
> action. See [Configure Document Action Settings](https://docs.mulesoft.com/idp/analyzing-documents-with-einstein#settings) for
> details about feature availability and configuration.

> [!NOTE] Einstein doesn’t use customer data to train any models for document analysis in IDP.

## Enhance Data Extraction With Einstein

When you add prompts to your Invoice or Purchase Order document actions, you can select whether to
use the default natural language processing model (IDP NLP) or Einstein to generate an answer for
each of your prompts. Einstein can answer complex questions that require further analysis of the
document instead of just searching and extracting a field. For example, you can ask Einstein what’s
the total amount due in an invoice after deducting taxes and other values from the document.

Use Einstein to analyze documents that don’t use a standard format or are difficult to read without
performing a complex analysis of the extracted data, such as a driver’s license or a certificate of
medical leave.

> [!NOTE] Einstein doesn’t use customer data to train any models for document analysis in IDP.

## See Also

- [Getting Started with Document Processing](https://docs.mulesoft.com/idp/document-processing)

- [Analyzing Documents With Custom User-Defined Schemas](https://docs.mulesoft.com/idp/analyzing-documents-with-einstein)

- [Analyzing Documents Using Pre-Built Schemas](https://docs.mulesoft.com/idp/creating-document-actions)

- [Publishing Document Actions](https://docs.mulesoft.com/idp/publishing-document-actions)

- [Supported Models](https://docs.mulesoft.com/idp/supported-models)

- [RPA Overview](https://docs.mulesoft.com/rpa-home/)
