---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 579620b60044254d09c582dd5258bb683de51d7a766dbf30a6139d4621e18dd6
title: Insurance Quoting APIs and Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_quoting_apis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_quoting_apis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22dc0f5e2a495ae67782c108d1971073b93f9b7a8d658e9abf94cc15ede6092f
description: Use quoting APIs to create, update, configure, and delete quotes and quote line items. Use the APIs to create guided flows for your external end users. Use invocable actions in Salesforce Flows and Omniscripts to gather information and create quotes.
products:
  - Insurance
release: "264"
---
# Insurance Quoting APIs and Invocable Actions

Use quoting APIs to create, update, configure, and delete quotes and quote line items. Use the APIs to create guided flows for your external end users. Use invocable actions in Salesforce Flows and Omniscripts to gather information and create quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## APIs

Insurance Create Quote API

This API performs a variety of functions, such as hydrate context, run rating processes, validate the product catalog, and run qualification and product configuration rules, and creates a quote.

Insurance Get Quote Detail API

This API fetches the details of a quote. It retrieves quote and quote line item details from a quote record, along with their attributes.

Insurance Update Quote API

This API performs key functions for existing quotes. It runs rating processes, validates the product catalog, and runs qualification and product configuration rules. It also adds and updates quote line item attributes, and deletes quote line items.

Insurance Product Rating API

This API rates products for use in quoting processes.

Insurance Product Surcharge API

This API calculates itemized taxes for quotes by using an expression set, amount, or percentage.

## Invocable Actions

Create Insurance Quote

This action creates an insurance quote by using a context ID or a set of user inputs that represent the quote details.

Get Insurance Quote Detail

This action fetches the details of an insurance quote.

Reprice Insurance Product

This action recalculates the price of insurance products based on user inputs.

#### See Also

- [Insurance Quoting Connect APIs](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/quote_business_api_overview.htm)
- [Insurance Quoting Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/quote_invocable_actions_parent.htm)