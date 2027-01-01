---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 483e2203a032f933d6741fa8e14808151df586d9b54730e3d738013828dfaaf5
title: SFR-v3 Embedding Model Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_sfr_v3_small.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_sfr_v3_small.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8e57851fadef79552a2282d68a0dee9c3e624c440f0ba017aabf7f1a139da25
description: The SFR-v3 embedding model is a multilingual model with a context window of 8,192 tokens, which helps your search indexes keep more context from long documents.
products:
  - Data 360
release: "264"
---
# SFR-v3 Embedding Model Reference

The SFR-v3 embedding model is a multilingual model with a context window of 8,192 tokens, which helps your search indexes keep more context from long documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a>.</td></tr></tbody></table>

In the embedding model list, this model appears as **Salesforce V3 Embedding Small**. This table lists technical details for the model.

 
| Model Info | Details |
| --- | --- |
| Model type | Text embedding model that accepts text as input and generates 768-dimensional embedding vectors. It's based on Google's EmbeddingGemma 300M text embedding model and extends the input context length to 8,192 tokens. |
| Model architecture | 308M parameter multilingual language model based on Gemma 3 |
| Context window | 8,192 |
| Model lineage | Based on google/embeddinggemma-300m |
| Languages | Multilingual |
| Fine-tuned from model | N/A |
| Quantized from model | N/A |
| Disclaimers and copyright attributions | [Gemma Terms of Use](https://gemma.ai/resources/terms/) |

## Performance and Evaluation

This section lists public benchmark scores and compares the model to E5.

- Improvement of +6.2 points on MTEB (56 tasks) and +4.1 points on the MTEB retrieval subset (15 tasks) over e5-large-v2
- Increased context length from 512 to 8,192 tokens, so the model keeps more context from long documents

     
| Model Info | MTEB (56 tasks) | Retrieval (15 tasks) | Model Size | Embedding Dimension | Context Length |
| --- | --- | --- | --- | --- | --- |
| e5-large-v2 | 62.2 | 50.6 | 335 million | 1024 | 512 tokens |
| SFR-v3 | 68.4 | 54.7 | 308 million | 768 | 8,192 tokens |