---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dc915cec196114bc707a4e22702353950279e5ef8813277868815cbb00a2149d
title: Sales Account Research Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_research_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_research_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e175ea2bed374bb5aae0abd1efb0fb886a9b37eb933437d3cbcdf310efb9ce06
description: Gain a deep understanding of your customers’ needs with generative AI-driven account research. Research and compile answers to key strategic questions with one click. Then, update account and account plan fields with the results. That way you save time and boost your ability to grow and retain customer relationships.
products:
  - Sales Cloud
release: "264"
---
# Sales Account Research Overview

Gain a deep understanding of your customers’ needs with generative AI-driven account research. Research and compile answers to key strategic questions with one click. Then, update account and account plan fields with the results. That way you save time and boost your ability to grow and retain customer relationships.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Sales or Industry add-on license or included in <strong>Agentforce 1 Sales Edition</strong>.</td></tr></tbody></table>

## Accessing Essential Information with Sales Account Research

Sales professionals need a deep understanding of their customers to create effective solutions that drive business growth and retention. The significant research involved with developing account strategies can be labor intensive. Using generative AI to assist with account planning significantly reduces the time spent on this research.

![An account plan record, with the Account Research Lightning component highlighted](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_research_access.png)

Access sales account research from the Account Research Lightning component on any account or account plan record page.

## Getting to Know Sales Account Research

Sales account research helps you compile answers to key strategic questions about your accounts. Quickly get a company overview from any account or account plan record. And, get information on competitive strengths and weaknesses, industry trends, key performance indicators, strategic priorities, and top competitors to enrich your account plan strategies.

![The Account Research Lightning Component, with four callouts](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_research_modal.png)

The seven out-of-the-box research areas are powered by web search results (1). Expand the results to see comprehensive responses (2). To ensure accuracy and trust, citations are included as part of the research output (3). Maintain control over the information by expanding, editing, and refining the generated research output. You can rewrite the research using your own company style or choose which research to save (4). Use the feedback component (thumbs up and down) to further train the large language model (5).

## Enrich Your Account Plans with Generated Insights

After research is generated for a research area, you can easily update corresponding fields on your account or account plan records, as long as you have permission to update them.

![A window where the user can select which Account Plan fields to update with research](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_research_enrichment_modal.png)

You have the flexibility to deselect individual fields. Be aware that preexisting data in the mapped fields is overwritten by the most recently generated research.

## Research Areas

The out-of-the-box research areas map to these Account and Account Plan fields.

  
| Research Area | Object | Field |
| --- | --- | --- |
| Company Overview | Account | Description |
| Competitive Strengths | Account Plan | Competitive Strengths |
| Competitive Weaknesses | Account Plan | Competitive Weaknesses |
| Industry Trends | Account Plan | Industry Trends |
| Key Performance Indicators | Account Plan | KPIs |
| Strategic Priorities | Account Plan | Strategic Priorities |
| Top Competitors | Account Plan | Competitors |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note You can generate results for all research areas from an Account record or an Account Plan record. You can only add results to fields that are mapped to fields on the record you’re currently on.

To best fit your unique business requirements, your Salesforce admin can use Prompt Builder to create custom research topics and map them to other account or account plan fields.

#### See Also

- [About Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_about.htm&language=en_US)
- [Prompt Builder](https://help.salesforce.com/s/articleView?id=ai.prompt_builder_about.htm&language=en_US)
- [Sales Account Plans](https://help.salesforce.com/s/articleView?id=sales.account_plans.htm&language=en_US)
- [Considerations for Using Sales Account Research](https://help.salesforce.com/s/articleView?id=sales.account_research_considerations.htm&release=264.0.0&type=5 "Before you research accounts with generative AI, consider supported functionality, usage, limitations and allowances, limits, and other issues.")