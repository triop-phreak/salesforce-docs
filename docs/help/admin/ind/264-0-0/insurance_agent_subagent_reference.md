---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28d4a81c930399e06f4f683270a215db9dcbaa409e970478376538f22801eb41
title: Insurance Service Assistance Subagent Reference
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_subagent_reference.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_reference.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88640b3de7e748e48a6a395b09661e1b4d57bd91e72c770a5acdb4bf6f643383
description: A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Insurance Service Assistance contains a library of standard subagents designed for insurance service representatives to help policyholders.
products:
  - Financial Services
release: "264"
---
# Insurance Service Assistance Subagent Reference

A subagent defines an agent's range of capabilities for a particular job to be done. Subagents help agents identify the types of user requests, determine the scope of requests, make decisions, and perform actions. Insurance Service Assistance contains a library of standard subagents designed for insurance service representatives to help policyholders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

- **[Subagent: Insurance Summarization](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_insurance_summarization.htm&release=264.0.0&type=5)**  
    The Insurance Summarization subagent answers questions related to the summary of an account, the summary of a policyholder, and the details of a quote. It retrieves and summarizes policyholder portfolios — including associated policies, assets, and coverages — and returns the line items and related relationships for individual insurance quotes.
- **[Subagent: Policy Servicing](https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_policy_servicing.htm&release=264.0.0&type=5)**  
    The Policy Servicing subagent helps customer service representatives generate a proof of insurance document. It fetches the policyholder's policies, assets, and participants, and generates a proof of insurance document that's attached to the selected policy record.