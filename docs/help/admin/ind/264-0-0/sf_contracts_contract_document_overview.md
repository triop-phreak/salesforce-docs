---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ebf6da605dcd6b1edf8cdd56d968b9c32bcbe8c75d53ff2b882e6bd593302f4
title: Agentforce for Contract Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_contract_document_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_document_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c1d70b0a500aaeb4df79462104aaf422434efb253f0a9ccc66ea1375e7cf17c
description: Use Agentforce to power AI-driven contract search. The Contract Document Overview topic lets contract managers and legal analysts summarize documents or ask questions about specific clauses. Customize the topic and prompt templates to match your business needs.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Agentforce for Contract Search

Use Agentforce to power AI-driven contract search. The Contract Document Overview topic lets contract managers and legal analysts summarize documents or ask questions about specific clauses. Customize the topic and prompt templates to match your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Sales, Agentforce for Platform, or Agentforce for Service add-on, Revenue Cloud Advanced, or Agentforce for Industries (X).</td></tr></tbody></table>

## Contract Document Overview Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ContractDocumentOverview</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_query_contract_document.htm&amp;type=5&amp;language=en_US" target="_blank">Query Contract Document</a></p>
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_revenue_summarize_contract_document.htm&amp;type=5&amp;language=en_US" target="_blank">Summarize Contract Document</a></p>
            </td>

          </tr>
        </tbody>
      </table>

_\*This action executes one or more prompt templates._

## Examples of Utterances Classified to This Topic

   
| Instructions | Example Utterance | Agent Response | Action Engaged |
| --- | --- | --- | --- |
| Retrieve a specific clause or data point. | “What are the payment milestones and due dates?” | “Milestone 1: Initial payment of $50,000 due within 10 business days of the Effective Date. Milestone 2: $50,000 due upon delivery of beta deliverables. Milestone 3: $50,000 due upon final acceptance of deliverables.” | QueryContractDocument |
| Generate a concise summary of the entire contract. | “Summarize this contract agreement.” | “This Consulting Services Agreement between Cloud Kicks and Zenith LLC establishes a 30-day notice period for termination, outlines a $150,000 annual retainer plus expense reimbursement, includes confidentiality and IP assignment clauses, and is governed by California law.” | SummarizeContractDocument |
| Summarize in defined chunks for lengthy contracts. | “Summarize this contract and keep chunk limit as 25.” | “Chunk 1 (lines 1–25): Parties, recitals, definitions… Chunk 2 (lines 26–50): Scope of services, deliverables… \[and so on\].” | SummarizeContractDocument |

## Guidelines and Considerations

Before using this topic, make sure you’ve completed the Contract Search setup and understand any constraints. See [Configure Contract Search](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_contract_search_for_contract_ai.htm&type=5&language=en_US) and [Contract Search Limitations](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_contract_search_limitations.htm&type=5&language=en_US).

- **[Set Up a Contract Agent](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_set_up_agentforce_employee_agent_aea_for_contract.htm&release=264.0.0&type=5)**  
    Create and configure a contract by using Agentforce Employee agent template to help your users efficiently find and manage contract-related information. After creating the agent, add essential contract search topics, and assign permissions to ensure the right users have access to relevant contract insights and functionalities.
- **[Customize the Contract Document Overview Topic for Contract Search](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_customize_the_contract_document_overview_topic_for_contract_search.htm&release=264.0.0&type=5)**  
    Edit the Contract Document Overview topic to reflect your contract search use case and ensure the content aligns with your organization's compliance, legal, and business standards. Customizing this topic helps surface the most relevant context when users interact with contract search results or ask follow-up questions in Agentforce
- **[Customize Prompt Templates for Contract Search](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_customize_prompt_template_for_contract_search.htm&release=264.0.0&type=5)**  
    Tailor prompt templates to improve the accuracy and relevance of contract search results for your business needs. Using Prompt Builder, select standard templates such as Contract Q&A or Summarize Contract, save them as new versions, and then customize as needed.
- **[Use Case: Customize the Contract Agent Experience](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_use_case_customize_the_contract_agent_experience.htm&release=264.0.0&type=5)**  
    In this use case, a Salesforce Admin customizes the Contract Agent to help legal and sales teams find and summarize key clauses, then send insights via email. Learn how to tailor prompt templates and agent actions to reflect your internal standards.