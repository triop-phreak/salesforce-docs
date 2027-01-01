---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e7602b7224bb976dcc47e2a6ed0b5a1f907a14311611f1afbe9d5ec4282cb51
title: AI and Data Usage in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_einstein_data_usage_in_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_einstein_data_usage_in_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbbd0732b2e241b6d7f571f70b775f8188162d0d40e2c444bb949214edac5923
description: AI is built on data. Review this table to find out which AI models Data 360 features support and the implications of turning off access to a model.
products:
  - Data 360
release: "264"
---
# AI and Data Usage in Data 360

AI is built on data. Review this table to find out which AI models Data 360 features support and the implications of turning off access to a model.

For more information on how to manage access to Large Language Models (LLM), see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Salesforce uses data submitted to a predictive AI feature to train global predictive models. Training these models improves your services and helps develop new features available at no additional cost. The information we use includes customer-submitted data, as defined in our [Main Services Agreement (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf), and usage data related to user interactions with Salesforce.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149312e52">AI Features</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149312e55"> AI Models Used</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149312e58">Implications of Disabling AI Models </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d149312e61">More Details</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Document AI</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">
              <ul>
                <li>GPT 5.4</li>

                <li>Gemini 2.5 Flash</li>

                <li>Gemini 3 Flash</li>

                <li>Claude Sonnet 4.6</li>

              </ul>
              <p style="margin-bottom:0;">Government Cloud: OpenAI GPT 4 Omni (OpenAI GPT-40) LLMs hosted on Microsoft Azure</p>
            </td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">Creating Document AI configurations, accessing the testing
              playground, and processing any extractions (API or batch) for new or
              existing configurations aren't available. You have view-only access
              to activated document schemas.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai.htm&amp;type=5&amp;language=en_US" target="_blank">Document AI</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Notebook AI</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">
              <ul>
                <li>OpenAI GPT-4o</li>

                <li>Gemini (multimodal)</li>

              </ul>
            </td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">Notebook AI uses the GPT-4o model to process uploaded files and
              the Gemini model to generate answers. If you disable the model, the
              feature becomes unavailable. Users don’t have access to previously
              uploaded and processed data in their notebooks.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_notebook_ai_research_analyze.htm&amp;type=5&amp;language=en_US" target="_blank">Explore and Research Content with
                Notebook AI</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Intelligent Context</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">
              <ul>
                <li>GPT 4.o</li>

                <li>GPT 5.4</li>

                <li>Claude Opus 4.6</li>

                <li>Claude Sonnet 4.6</li>

                <li>Gemini 3.0 Flash</li>

              </ul>
            </td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">Intelligent Context uses the model to analyze sample content to
              generate recommended processing configuration. It processes sample
              content by using LLM-based parsing and LLM-based pre-processing
              techniques. If you disable the model, the Intelligent Context
              feature is unavailable.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_intelligent_context.htm&amp;type=5&amp;language=en_US" target="_blank">Intelligent Context in Data
                360</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">LLM-based Parsing and LLM-based Visual Data Processing</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">
              <ul>
                <li>GPT 4.o Omni</li>

                <li>GPT 5.4</li>

                <li>Anthropic Claude Opus 4.6 Opus on Amazon</li>

                <li>Anthropic Claude Sonnect 4.6 on Amazon</li>

                <li>Google Gemini 3.5 Flash</li>

              </ul>
            </td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">LLM_based Parsing and LLM-based Visual Data Processing features
              aren’t available for a new search index and Intelligent Context
              configuration. The existing search index fails to process new
              content, but you can use previously processed content.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_llm_parsing_preprocessing.htm&amp;type=5&amp;language=en_US" target="_blank">LLM-Based Parsing</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">LLM-based Image processing</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">Open AI GPT-4o</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">Use LLM to enhance responses from information available in
              images. If the model is disabled you can’t process new images using
              the LLM, but you can use previously processed content.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">To enable image processing with a LLM when you select chunking
              strategies see: - <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_create_vector_index_config.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Create a Vector Search Index
                  with Advanced Setup</u></a> - <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_hybridsearch_index_create.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Create a Hybrid Search Index
                  with Advanced Setup</u></a></td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Enriched Index</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">Claude Haiku 4.5</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 "> The enriched indexing feature isn’t available for a new Search
              Index. The existing search index fails to process new content, but
              you can use previously processed content.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_enriched_index.htm&amp;type=5&amp;language=en_US" target="_blank">Enriched Indexing of Content
                Chunks</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Agentic Segment Creation</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">OpenAI GPT4.1</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">LLMs are used in Data 360 segmentation to enhance data insights
              and improve segmentation strategies.If you disable the model,
              segment creation fails.</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_segments.htm&amp;type=5&amp;language=en_US" target="_blank">Create Segments in Data
                360</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Predictive AI Models</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">Models in Data 360 are org-specific.</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">N/A</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive.htm&amp;type=5&amp;language=en_US" target="_blank">Predictive AI in Data
                360</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Predictive AI Sentiment and Classification Models</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">Models in Data 360 are global.</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">N/A</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_ai_predictive.htm&amp;type=5&amp;language=en_US" target="_blank">Predictive AI in Data
                360</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="AI Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e52 ">Salesforce Catalog</td>

            <td data-label="AI Models Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e55 ">N/A</td>

            <td data-label="Implications of Disabling AI Models" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e58 ">N/A</td>

            <td data-label="More Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d149312e61 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_catalog.htm&amp;type=5&amp;language=en_US" target="_blank">Salesforce Catalog</a></td>

          </tr>
        </tbody>
      </table>