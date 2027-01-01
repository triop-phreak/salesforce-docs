---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 59518251ffcf2ba79824d11d888e03e35105e0ef31b114db81f01fbe6fb52b05
title: Search, Summarize, and Interact with Contracts Using AI
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_search_summarize_and_interact_with_contracts_using_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_search_summarize_and_interact_with_contracts_using_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f61305f460d330bfc3b474acfdb44842bda02450bc12682405bd34e3e2feef25
description: Use Contract Search with AI to query and analyze contract documents using natural language. You can view matching contracts, ask questions, summarize content, and preview or download contract documents.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Search, Summarize, and Interact with Contracts Using AI

Use Contract Search with AI to query and analyze contract documents using natural language. You can view matching contracts, ask questions, summarize content, and preview or download contract documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26409e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26409e67 ">To use contract search:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26409e67 ">
              <p>CLM Runtime User</p>
              <p> AND </p>
              <p>Contracts AI User</p>
              <p> AND </p>
              <p style="margin-bottom:0;">Prompt Template
                User</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Search Contracts** on the Contracts list page.
2. Click **Got it**.
3. Enter your query in the **Start your search** box using natural language.
    
    Example: "Show me all contracts where the payment term is 30 days and there is protection against failure of delivery due to an upcoming storm in the state of California"
4. Press Enter to view the search results with matching contract segments.
    
    ![Search Contracts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_contract_search.png)
5. To generate a context-aware summary of the contract document, click **Summarize this**. The summary is based on the context of your search query and highlights key information from the document.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The first two results are summarized automatically. You can see **Summarize this** only for the remaining results.
6. To ask a question about a specific contract document, click **Ask Contract Questions**. Enter your question in natural language to get AI-powered answers based on the contract's content.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)
    
    Note The Ask Contract Questions icon is visible if a contract agent is configured. See [Set Up a Contract Agent](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_agentforce_employee_agent_aea_for_contract.htm&release=264.0.0&type=5 "Create and configure a contract by using Agentforce Employee agent template to help your users efficiently find and manage contract-related information. After creating the agent, add essential contract search topics, and assign permissions to ensure the right users have access to relevant contract insights and functionalities.").
7. To preview or download the contract document:
    1. Click the **More Actions** icon.
    2. Select **Preview Document** or **Download Document**.

Sample contract search queries:

- Show me all contracts with Cloud Kicks where the payment term is less than 30 days and there is protection against failure of delivery
- Pull up all agreements with Cloud Kicks where the delivery schedule is under 7 days and there are terms which protect against unforeseen circumstances
- Provide me the list of agreements with Cloud Kicks where there are no additional damages to be paid in lieu of any untoward incident
- Show me all contracts where the payment term is less than 30 days and there is protection against failure of delivery
- Pull up all agreements where the delivery schedule is under 7 days and there are terms which protect against unforeseen circumstances
- Provide me the list of agreements where there are no additional damages to be paid in lieu of any untoward incident
- Show me all contracts with Cloud Kicks where the payment term is less than 30 days and there is protection against failure of delivery due to an upcoming storm in the state of California
- Pull up all agreements with Cloud Kicks where the delivery schedule is under 7 days and there are terms that protect against unforeseen circumstances

- **[Sample Contract Queries and Follow-Up Questions for AI Interactions](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_sample_contract_queries_and_follow_up_questions_for_ai_interactions.htm&release=264.0.0&type=5)**  
    Use the following examples to help you write effective natural-language prompts when using Contract Search with AI. These samples include queries that retrieve relevant contracts and follow-up questions you can ask to explore contract details. The AI maintains context across interactions, so you can continue asking questions without repeating information.
- **[Use Case: Extract Key Terms from Contracts Using AI](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_case_extract_key_terms_from_contracts_using_ai.htm&release=264.0.0&type=5)**  
    As a Sales Representative reviewing an agreement with Cloud Kicks, use AI-powered contract tools to locate the MSA, extract renewal, pricing, and termination terms, ask clarifying questions, and share a summary with your team for internal alignment.