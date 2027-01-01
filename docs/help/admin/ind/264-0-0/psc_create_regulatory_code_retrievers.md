---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f538b9319d61c387acdfa04eeddc00091a2b5dec8a8b69b63a0f175a3cadc541
title: Create the Regulatory Code Retriever
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_regulatory_code_retrievers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_regulatory_code_retrievers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24b30dbfe6d96d2516004bb92f01f6738fd485d7fdf4841a279a6afd70d9f550
description: Create a retriever in AI Models, formerly Einstein Studio, that returns active regulatory codes so the Complaint Resolution Agent can identify potentially violated codes.
products:
  - Public Sector
release: "264"
---
# Create the Regulatory Code Retriever

Create a retriever in AI Models, formerly Einstein Studio, that returns active regulatory codes so the Complaint Resolution Agent can identify potentially violated codes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Complete the steps in [Set Up Similar Complaints Agent Actions](https://help.salesforce.com/s/articleView?id=ind.psc_set_up_similar_complaints_agent_actions.htm&release=264.0.0&type=5 "Add the agent actions and prompt templates that let the Complaint Resolution Agent find similar complaints, similar unresolved complaints, and similar complaints against the same perpetrator.").

1. Open **AI Models** (formerly Einstein Studio), and then go to **Retrievers** | **New Retriever**.
2. Name the retriever `Regulatory Code Retriever`.
3. Under **Define Filters**, select **Filter Documents to Return**, and then add the filter condition `Is Active Equal To true`.
4. Set **Number of results to return** to 20.
5. Set **Fields to Return** to `Subject`, `Description`, and `Regulatory Code Id`.
6. Save the retriever.
7. In the `relevant_rc_codes` prompt template, paste the retriever ID.