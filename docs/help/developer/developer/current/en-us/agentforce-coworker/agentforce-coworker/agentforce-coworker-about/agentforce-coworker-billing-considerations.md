---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15bb0de787647838fdda3da3dd79e2b284f5faef7ce3261cef3d26d6ff8bd89b
title: Billing Considerations for Agentforce Coworker
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-about/agentforce-coworker-billing-considerations.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7af48d7457edfca2832c764e2289c35af6a1fba6a37ecdcc4948846bd6670f13
products:
  - Agentforce
---
# Billing Considerations for Agentforce Coworker

Review billing before you assign access. Seat-based and usage-based pricing can coexist in one org. Billing follows each user's license and setup.

To review billed consumption, see [Monitor Agentforce Coworker Credit Consumption in Digital Wallet](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-monitor-consumption.html).

## Supported Pricing Models

### Seat-based

**Agentforce Coworker for Enterprise or Unlimited Edition Licenses**

- These are per-user monthly licenses that give authenticated users unmetered access to Agentforce Coworker.
- Each license also adds 30 MB per user per month of unstructured data ingestion and indexing, pooled across your org, so Agentforce Coworker can search content from all of your ingested sources.
- Agentforce Coworker for Enterprise or Unlimited Edition licenses can't be purchased along with Agentforce 1 Edition or Agentforce for Sales, Service, or Industries Licenses.

**Agentforce 1 Edition or Agentforce for Sales, Service, or Industries Licenses**

- These licenses include unmetered Agentforce Coworker access for authenticated, permitted users, with no additional license required.

### Usage-based

**Flex Credits, Einstein Requests, or Data Services Credits**

- Provides access to users paying per interaction with Agentforce Coworker.
- Verify Salesforce Foundations entitlements and credit terms with your account executive.
- To estimate the number of Flex Credits your org needs for Agentforce Coworker and any other usage-based products, access the [Flex Credit Pricing Calculator](https://www.salesforce.com/agentforce/pricing/calculator/).
- To consume Flex Credits instead of Einstein Requests, upgrade to a non-legacy Salesforce Foundations license.

### Free Trial

**30-Day Agentforce Coworker Free Trial**

- Queries and tasks that Agentforce Coworker completes without delegating are free during the [30-day trial](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-enable-free-trial.html) for all users who've been given access to the trial.
- Data 360 ingestion and indexing and delegated agent actions still consume credits. Digital Wallet consumption alerts still apply to that usage.
- After the trial, access continues with no further admin approval. Usage consumes credits unless those users have seat-based licenses. Buying seat-based licenses during the trial keeps those users unmetered after day 30.
- [Turn the trial off](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-enable-free-trial.html) before day 30 if you don't plan to continue on usage-based billing.

## Billing by Feature

**note:** In the table and example, "Agentforce Coworker seat" refers to Agentforce Coworker for Enterprise or Unlimited Edition Licenses. "Agentforce seat" refers to Agentforce 1 Edition or Agentforce for Sales, Service, or Industries Licenses. Free trial scenarios aren't included in the table or example.

| Feature                                                    | Agentforce Coworker seat                                                                         | Agentforce seat                                                                                                                                                                                                                                                              | Usage-based                                                                                                                                                                                                                                                                  |
| :--------------------------------------------------------- | :----------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| CRM queries                                                | Included                                                                                         | Included                                                                                                                                                                                                                                                                     | [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5) (Standard, Basic, or Advanced Prompts)                |
| Slack queries                                              | Included                                                                                         | Included                                                                                                                                                                                                                                                                     | [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5) (Standard, Basic, or Advanced Prompts)                |
| Federated source queries                                   | Included                                                                                         | Included                                                                                                                                                                                                                                                                     | [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5) (Standard, Basic, or Advanced Prompts)                |
| Skills                                                     | Included                                                                                         | Included                                                                                                                                                                                                                                                                     | [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5) (Standard, Basic, or Advanced Prompts)                |
| File upload in an Agentforce Coworker chat                 | Included                                                                                         | Included                                                                                                                                                                                                                                                                     | [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&type=5) or [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5) (Standard, Basic, or Advanced Prompts); Larger files and photos consume more credits. |
| Data 360 sources: unstructured data ingestion and indexing | Includes 30 MB/user/month; additional MB usage can consume credits                               | [Flex Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5) or [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) (Unstructured Data and Intelligent Processing) | [Flex Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5) or [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) (Unstructured Data and Intelligent Processing) |
| Data 360 sources: queries                                  | Included if triggered by Agentforce Coworker; consumes credits if triggered by a delegated agent | Included if triggered by Agentforce Coworker; consumes credits if triggered by a delegated agent                                                                                                                                                                             | [Flex Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_flex_credits_for_data360.htm&type=5) (Data 360 Querying) or [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5) (Data Queries)             |
| Agent delegation                                           | Billed under the delegated agent's terms                                                         | Billed under the delegated agent's terms                                                                                                                                                                                                                                     | Billed under the delegated agent's terms                                                                                                                                                                                                                                     |

### Example

Jordan and Mei work at Pronto Co., which has 100 users. Their requests bill differently depending on whether they have an Agentforce Coworker seat, an Agentforce seat, or a usage-based plan.

- **Queries:** Jordan asks Agentforce Coworker about open opportunities (CRM query) and a launch decision discussed in Slack (Slack query). Mei asks Agentforce Coworker about policy docs, which query her Google Drive (federated source query) and PDFs she ingested into Data 360 (Data 360 query). With seat-based licenses, these queries are included. With usage-based licenses, these queries consume credits.
- **Agent delegation:** Jordan asks Agentforce Coworker to draft and send a customer email. Drafting the email is included on seat-based licenses and consumes credits on usage-based licenses. To send the email, Agentforce Coworker automatically delegates to another Agentforce agent Jordan has access to. For seat-based and usage-based licenses, sending the email via agent delegation bills under the other agent's terms.
- **Indexing:** Pronto Co. ingests 3,500 MB of PDFs into Data 360 in month one and 1,000 MB in month two, for 4,500 MB overall. With 100 Agentforce Coworker seats, Pronto Co. pools 3,000 MB a month for its org (30 MB per user per month). In month one, the first 3,000 MB is included and the other 500 MB consumes credits. In month two, all 1,000 MB is included, and unused allowance doesn't roll over. With Agentforce seats and usage-based plans, all 4,500 MB consumes credits.
- **File upload:** Mei asks Agentforce Coworker to tell her who's named in a contract. She attaches Pronto Co.'s 20-MB services agreement and a photo of a signed page. Storing the files doesn't require Data 360 ingestion or indexing. With a seat-based plan, the request is included. With usage-based licenses, the request consumes credits like any Agentforce Coworker prompt, plus extra credits to parse the files.

## See Also

- [Make Slack Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-new-data-sources.html)
- [Make Data 360 Objects Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-connect-to-existing-data-sources.html)
- [Make Google Workspace Apps Searchable in Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-google-make-searchable-fed-search.html)
