---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa31f7abb7c4e6ef0373c77c88950f92bf66bbcb89775b8655f6c2cdc4d5cc4c
title: Considerations for Working in Sales Cloud Everywhere
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sf_chrome_extension_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sf_chrome_extension_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61d3baa53cc227f01b64c3346f32b84f8ba9d16358833228f48ea2f850cd8099
description: As you work in the Salesforce Chrome extension, keep these considerations in mind.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Working in Sales Cloud Everywhere

As you work in the Salesforce Chrome extension, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud</td></tr></tbody></table>

When Salesforce finds an exact match for the company or person you’re viewing on a web page, you can give instructions about the current record. Agentforce understands that the instructions are for the matching record, so including that information in the instructions isn’t necessary.

Dependent fields and dependent lookups aren’t supported while editing in the Key Fields section. If they’ve been added to the compact layout, the dependent values don’t respect the restrictions provided by their main field and instead display all possible values.

The default fields in the Key Fields section are the fields on the compact page layout. When editing the key fields, you can add any fields from the full page layout.

State and country picklists aren’t supported in the Key Fields section. Instead, enter the exact string value for state and country when adding or updating data in these fields.

Address autocompletion isn’t supported in Sales Cloud Everywhere and doesn’t appear on record pages in edit mode.