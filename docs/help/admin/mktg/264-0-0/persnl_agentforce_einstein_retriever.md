---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 55e9767368140c9cfd4942da61b5966994c2b9b6eda0a26b738c0ec262a2b954
title: Configure an Einstein Retriever and Reference it in a Prompt Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_agentforce_einstein_retriever.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_einstein_retriever.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1605e8dcdb8aa87036055e5d7ce12af54f54a601ec26a0e7d3c23823c630af85
description: Create an Einstein Retriever to fetch relevant DMO data based on conversation context and inject it into prompt templates.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure an Einstein Retriever and Reference it in a Prompt Template

Create an Einstein Retriever to fetch relevant DMO data based on conversation context and inject it into prompt templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10575e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">To manage retrievers or versions in Einstein Studio (create, edit, and
              delete):</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">Data Cloud Architect</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">To create and manage prompt templates in Prompt Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">
              <p>Prompt Template Manager permission set</p>
              <ul>
                <li>Manage Prompt Templates</li>

                <li>Execute Prompt Templates</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">To create and manage Agentforce Service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10575e38 ">Manage Agentforce Service Agents permission set AND Manage AI Agents</td>

          </tr>
        </tbody>
      </table>

Einstein Retrievers implement Retrieval Augmented Generation (RAG), acting as semantic search engines that query Data 360 indexes. When an Agentforce interaction occurs, the retriever searches indexed DMO data using the customer's intent, then dynamically injects results into prompt templates as contextual variables. Prompt templates then use this retrieved data to generate personalized, context-aware responses that combine LLM reasoning with your real-time business information.

1. Configure a retriever based on your created search index and Data Model Objects (DMOs)
    
    See [Create an Individual Retriever](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever_create.htm&language=en_US).
2. Create a prompt template.
    
    See [Create a Flex Prompt Template](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_create_flex_prompt_template.htm&language=en_US).
    
     
    | Field | action |
    | --- | --- |
    | Template Type | Select Flex. |
    | Template Name | Add a descriptive name (for example, `NTO_OutdoorGearFinder`). |
    | Description | Add a description (for example, `Outputs JSON of suggested products based on user input)`. |
    | Resources | Add your retriever. |
3. Write the prompt template text with these sections:
    
    - **Role** - Define the agent's persona and purpose.
    - **Context** - Describe your product categories and data structure.
    - **Format and Guardrails** - Specify response rules (JSON only, no invented data).
    - **Instructions** - Define the process for handling user queries.
    - **Data Source** - Reference your Einstein Retriever with the syntax `{!$EinsteinSearch:Your_Retriever_Name.results}`
    - **Output Instructions** - Map DMO fields to JSON output structure.
    - **Example** - Provide sample input and expected JSON output.
4. Create an agent action with the prompt template.
    
    See [Create a Custom Agent Action in the Legacy Builder](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_custom.htm&language=en_US).
    
     
    | Field | action |
    | --- | --- |
    | Reference Action Type | Select Prompt Template |
    | Action Name | Add a name (for example, `NTO_OutdoorGearRecommendations`). |
    | Description | Add a description (for example, `Provides personalized outdoor gear recommendations using the product catalog`). |
    | Template Selection | Select the your prompt template (in this example, `NTO_OutdoorGearFinder`). |
    
    For the expected JSON schema and formatting requirements for the Adaptive Web Agent Component (AWAC), see [Response Structure](https://help.salesforce.com/s/articleView?id=mktg.persnl_agentforce_response_structure.htm&release=264.0.0&type=5 "Configure prompt templates to return a structured JSON response that renders rich content in the Adaptive Web Agent Component (AWAC).").

#### See Also

- [_Salesforce Help:_ Retrieve Data](https://help.salesforce.com/s/articleView?id=data.c360_a_ai_retriever.htm&language=en_US)
- [_Salesforce Help:_ Best Practices for Building Prompt Templates](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_best_practices.htm&language=en_US)