---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b925e45970df040ed750aae77ee8d3cb54d907428740e335f09e846f18ffc26
title: How to Keep Contract Line Items in Sync with Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_lineitems.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_lineitems.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a89eda479ad8e086c8fde4b0268ae18aade5a159792e94579d91417da4b0dde
description: Data True-Up syncs line item details between a generated document and a Sales Contract Line Item record and its related records. Context Service document templates support Data True-Up line-item tokens.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# How to Keep Contract Line Items in Sync with Data True-Up

Data True-Up syncs line item details between a generated document and a Sales Contract Line Item record and its related records. Context Service document templates support Data True-Up line-item tokens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

When a template includes a line-item table, such as a product or service list per contract, map each line-item record to a row in the document by using repeating section tokens with the DT\_ prefix.

After generating the document or modifying the line-item content in Salesforce or the document, use Data True-Up to fetch the current values or write changes back. Data True-Up keeps product or service fields such as quantity, total price, aligned between the document and the Salesforce record.

Make sure that the line-item repeating section and the field tokens use the correct API names. Data True-Up reconciles only the fields that it supports for sync. See [Supported Data Type Fields for Data True-Up](https://help.salesforce.com/s/articleView?id=ind.supported_data_type_fields_for_data_true_up.htm&type=5&language=en_US).

## Format for Line-Item Tokens

The DT\_ prefix identifies which line items participate in the Data True-Up reconciliation process.

```
{{#DT_LineItems}}
  {{DT_ProductName}}    {{DT_Quantity}}    {{DT_UnitPrice}}  {{DT_TotalPrice}}
{{/DT_LineItems}}
```

- Define the start and end of the repeating line-item section by using the {{#DT\_LineItems}} and {{/DT\_LineItems}} tokens.
- Use tokens with the DT\_ prefix within a section, such as {{DT\_Product Name}}. Match them to the API field names defined for the line-item object so they participate in Data True-Up reconciliation.
- Replace DT\_LineItems with your organization’s line-item object API name while preserving the DT\_ prefix for Data True-Up compatibility.
- Before you reconcile the referenced fields, confirm that Data True-Up supports them. See [Tokens in Microsoft Word or Microsoft PowerPoint Documents](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_doc_gen_tokens_microsoft.htm&type=5&language=en_US).

## Using Data True-Up and Standard Tokens Together

You can include standard tokens inside a Data True-Up line-item section. This approach helps reduce the number of Data True-Up tokens and stay within the supported limit.

```
{{#DT_LineItems}}
  {{DT_ProductName}}    {{Quantity}}
{{/DT_LineItems}}
```

In this example, only tokens with the DT\_ prefix count toward the Data True-Up token limit. This pattern is useful when you don’t need reconciliation for every field.

- {{DT\_ProductName}} participates in Data True-Up reconciliation.
- {{Quantity}} is a standard token and resolves as a normal replacement value.