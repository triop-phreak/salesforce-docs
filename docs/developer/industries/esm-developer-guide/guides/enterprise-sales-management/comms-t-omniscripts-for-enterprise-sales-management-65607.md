---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 081a7c6bcb3ed4181b7ebbead53a6b40d2969f5eb238ffb091951dc6ae2032ac
title: Omniscripts for Enterprise Sales Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/esm-developer-guide/guides/enterprise-sales-management/comms-t-omniscripts-for-enterprise-sales-management-65607.md
canonical_url: https://developer.salesforce.com/docs/industries/esm-developer-guide/guide/comms-t-omniscripts-for-enterprise-sales-management-65607.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4656b6fbc098f46e4569fa816468f91658f0f776614bbdbae9e6beecaf4f158
products:
  - Industry Solutions
---

# Omniscripts for Enterprise Sales Management

Enterprise Sales Management uses Omniscripts to implement key business processes, such as to create a quote or generate a proposal document.

|Omniscript|Description|Called By|
|----------|-----------|---------|
|b2bExpress/CreateQuote|This Omniscript is used to create a quote by choosing the account, opportunity, and price list.|Create Quote button in Account and Opportunity|
|b2bExpress/generateProposalDocument|This Omniscript is used to generate a proposal from a quote.|Custom button in Quote as well as in Enterprise Sales Management|
|b2bExpress/generateProposalDocumentLWC|This Omniscript is used to generate a proposal from a quote using LWC.|Custom button in Quote as well as in Enterprise Sales Management|
|ESM/QuoteEnrichForAll|This Omniscript is used to update the billing details, connect date, and phone number for all the selected line items in an enterprise quote.|Enrich Quote button on Enterprise Sales Management Summary page. This Omniscript is called when **All** is selected in **Displaying** on the Summary page.|
|ESM/QuoteEnrichForInstallation|This Omniscript is used to update the connect date for all the selected line items in an enterprise quote.|Enrich Quote button on Enterprise Sales Management Summary page. This Omniscript is called when **Installation** is selected in **Displaying** on the Summary page.|
|ESM/QuoteEnrichForNumberAssignment|This Omniscript is used to update the phone numbers for all the selected line items in an enterprise quote.|Enrich Quote button on Enterprise Sales Management Summary page. This Omniscript is called when **Number Assignment** is selected in **Displaying** on the Summary page.|
|ESM/QuoteEnrichForPayment|This Omniscript is used to update the billing account associated with all the selected line items in an enterprise quote.|Enrich Quote button on Enterprise Sales Management Summary page. This Omniscript is called when **Payment** is selected in **Displaying** on the Summary page.|

