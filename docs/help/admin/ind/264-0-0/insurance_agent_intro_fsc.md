---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b74c153c23f23161db6144cf13913b23fe8970d157df3455633edb64eea555ab
title: Insurance Service Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_intro_fsc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_intro_fsc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f59596025877b3fba88adf0a27300ba7a54830b8a0bdf8ea1c52d823d0207544
description: "Provide insurance reps with summaries of policyholder portfolios, overviews of individual insurance quotes, and proof of insurance documents by using the Agentforce for Financial Services: Insurance Service Assistance AI agent. The assistance relies on the Salesforce Insurance data model. Portfolio summaries include all associated policies, assets, and coverages. Quote overviews include line items and related relationships."
products:
  - Financial Services
release: "264"
---
# Insurance Service Assistance

Provide insurance reps with summaries of policyholder portfolios, overviews of individual insurance quotes, and proof of insurance documents by using the Agentforce for Financial Services: Insurance Service Assistance AI agent. The assistance relies on the Salesforce Insurance data model. Portfolio summaries include all associated policies, assets, and coverages. Quote overviews include line items and related relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Make sure you review the available resources for Einstein Generative AI and Agentforce before you implement Agentforce for your company as per your requirements.

Insurance Service Assistance agents enhance a rep’s efficiency and decision-making while ensuring the confidentiality of sensitive information.

The agent template includes two subagents, Insurance Summarization and Policy Servicing, and six actions, Get Insurance Quote Details, Summarize Insurance Policyholder, Fetch Asset, Fetch Participant, Fetch Policies, and Generate Proof of Insurance.

Insurance Service Assistance subagents use these actions. You can customize these actions according to your business requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214307e88">Agent Action</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214307e91">Associated Subagents</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d214307e94">Reference Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Summarize Insurance Policyholder</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Insurance Summarization</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__SummarizeInsurancePolicyholder</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Get Insurance Quote Details</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Insurance Summarization</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__GetInsuranceQuoteDetails</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Fetch Policies</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Policy Servicing</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__FetchPolicies</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Fetch Asset</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Policy Servicing</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__FetchAsset</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Fetch Participant</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Policy Servicing</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__FetchParticipant</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Generate Proof of Insurance</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Policy Servicing</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">policyagent__GenerateProofOfInsurance</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Identify Record by Name</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">
            <p>Insurance Summarization</p>
            <p style="margin-bottom:0;">Policy Servicing</p>
          </td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">EmployeeCopilot__IdentifyRecordByName standard action</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Query Records</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Insurance Summarization</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">EmployeeCopilot__QueryRecords standard action</td>

        </tr>
        <tr class="">
          <td data-label="Agent Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e88 ">Get Record Details</td>

          <td data-label="Associated Subagents" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e91 ">Insurance Summarization</td>

          <td data-label="Reference Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d214307e94 ">EmployeeCopilot__GetRecordDetails standard action</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important This feature uses [Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai.htm&language=en_US) and may consume Einstein Requests or Flex Credits or **Data 360** Requests. [Einstein Generative AI Features](https://help.salesforce.com/s/articleView?id=ai.generative_ai_solutions.htm&language=en_US) and **Data 360** are provided on a separate infrastructure with different security protections and physical hosting locations than the Services. See [Salesforce Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/).

- **[Set Up Agentforce for Financial Services: Insurance Service Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_setup.htm&release=264.0.0&type=5)**  
    Turn on Einstein and Agentforce, assign permissions, and then create and activate the agent.
- **[Create an Agent from the Agentforce Insurance Service Assistance Template](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_create_from_template.htm&release=264.0.0&type=5)**  
    Use the Insurance Service Assistance template of type Agentforce Employee Agent to get an agent up and running for your insurance reps. You can customize the template to include subagents and actions specific to your business needs.
- **[Considerations for Agentforce for Financial Services: Insurance Service Assistance](https://help.salesforce.com/s/articleView?id=ind.insurance_summarization_considerations.htm&release=264.0.0&type=5)**  
    To use the Insurance Service Assistance agent template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
- **[Insurance Service Assistance Subagent Reference](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_reference.htm&release=264.0.0&type=5)**  
    A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Insurance Service Assistance contains a library of standard subagents designed for insurance service representatives to help policyholders.
- **[Summarize Insurance Policyholders and Get Quotes](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_work_with.htm&release=264.0.0&type=5)**  
    Use the Agentforce for Financial Services: Insurance Service Assistance agent to summarize policyholder portfolios and get individual insurance quotes.
- **[Generate Proof of Insurance](https://help.salesforce.com/s/articleView?id=ind.insurance_generate_proof_of_insurance.htm&release=264.0.0&type=5)**  
    Use the Agentforce for Financial Services: Insurance Service Assistance to generate a proof of insurance document and attach it to a policy.