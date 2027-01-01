---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fea1dcbc5771f27cd633928a826fe86553c395026a995886966721329ed93a00
title: About Retrievers in Prompt Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/prompt_builder_ground_rag_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.prompt_builder_ground_rag_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2f2059d2f91fb403417a4a393f4b9cd6cf929616e1ddf6e223d28dbf0e98909a
description: Use retrievers in prompt templates to search for and return relevant information from knowledge that's indexed in Data 360. Retrievers augment prompt templates by providing relevant, specialized grounding information for prompts. Retrievers are created in AI Models (formerly Einstein Studio).
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# About Retrievers in Prompt Templates

Use retrievers in prompt templates to search for and return relevant information from knowledge that's indexed in Data 360. Retrievers augment prompt templates by providing relevant, specialized grounding information for prompts. Retrievers are created in AI Models (formerly Einstein Studio).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Einstein for Platform, or Einstein or Agentforce for Sales or Service add-on, or Agentforce Foundations</td></tr></tbody></table>

## Retrievers as Resources

In Prompt Builder, you can add a retriever as a resource to a prompt template. You can select from these types of retrievers:

- Individual retrievers created in AI Models
- Ensemble retrievers created in AI Models
- Web retrievers created in Agentforce Data Library

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Default individual retrievers, created previously when a search index was created in Data 360, are supported in prompt templates but new default individual retrievers are no longer created.

## Retriever Settings

After adding an active retriever to a prompt template, you can use the Template Settings side panel to fine-tune retriever settings, such as:

- **Search Text**: A fully dynamic field that uses merge fields from your prompt template inputs or free text to search the indexed data. The search text input to the retriever is limited to 255 characters, globals, and prompt inputs. To insert merge fields, use the resource picker above the search text area.
- **Output Fields**: The returned fields in the retriever that contain the search results. By default, all fields defined in the retriever configuration are added to the LLM prompt. However, you can select just the fields you want from the available output fields of the retriever.
- **Number of Results**: The maximum number of retrieved results, such as 15 knowledge article chunks or 10 similar case chunks.

If no value is specified for the list of output fields or the number of results, Prompt Builder uses the values set when the Einstein Search Retriever was created. Access to retrievers and their data is controlled by the [Data Cloud permission sets.](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)

## Data Returned From the Retriever

Data returned from the retriever is shown in the Prompt Builder Preview Resolution in JSON format. The prompt template response is then customized based on the search criteria.

## Considerations

The search text field for retrievers is limited to globals and prompt inputs. It can’t use other sources, such as related list, Flow, or Apex.