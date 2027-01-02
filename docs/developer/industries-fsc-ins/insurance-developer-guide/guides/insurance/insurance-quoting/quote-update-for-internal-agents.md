---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1a1a07faab0d5efde10458e046aa5a4b4633a740c6f2d33a83bd57e771c55922
title: Implement Quote Update Functionality for Insurance Representatives
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/quote-update-for-internal-agents.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/quote-update-for-internal-agents.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0730610ca6a7bfa9d90ee5e5a9c9e2b6ab465cfc29182353684f6f2d0cebf2ed
products:
  - Insurance
---

# Implement Quote Update Functionality for Insurance Representatives

This user journey applies when a policyholder wants to update an existing quote, such as adding, deleting, or editing quote line items.

**Assumption**

It’s assumed that the insurance representative has collected the policyholder's requirements to update a quote.

Use the quote ID to update the quote.

1.  Make a PATCH request on the [Insurance Quote Details](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_quote_details.htm) Connect API to update the quote.

    This request returns a new price-adjusted quote ID in the response.


