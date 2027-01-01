---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0a742bc3dfa89ee9fd206d901d9bf58e6285e4a21179127526e0c2068d00e325
title: "Considerations for Agentforce for Financial Services: Insurance Service Assistance"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_summarization_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_summarization_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f5d892cc86d537c347e5970a98d699226897446d521a562d1ff1a6c3fe92dc4
description: To use the Insurance Service Assistance agent template, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Financial Services
release: "264"
---
# Considerations for Agentforce for Financial Services: Insurance Service Assistance

To use the Insurance Service Assistance agent template, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

## Insurance Service Assistance Agent Template Language and Locale Support

The Insurance Service Assistance agent template supports English in these locales:

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | en\_US |

## Large Language Model Support

The Insurance Service Assistance agent template supports these models:

| Model |
| --- |
| OpenAI and Azure OpenAI GPT-4o (GPT 4 Omni) |

## Einstein Trust Layer Service Support

The Insurance Service Assistance agent template supports the Trust Layer services supported by the [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US) type.

## Usage Types Billed By Insurance Service Assistance Agents

The Insurance Service Assistance agent uses generative AI and Data 360 to ingest, store, and process data. You’re billed in these categories when you use Insurance Service Assistance. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## Other Considerations

If your org doesn't have multi-currency enabled, Insurance Summarization provides amounts in the currency specified in the Currency Locale field. If your org has multi-currency enabled, Insurance Summarization provides amounts in the currency specified in the Corporate Currency field.