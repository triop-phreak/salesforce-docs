---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02adf7b678b61b81119ab9c063367679c0eaa47c418831921eab38f159240918
title: Nested and Related Record Tokens in Data True-Up
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_datatrueup_nestedtokens.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_datatrueup_nestedtokens.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7cc358d553e3f660cfa0e13622fd8762206b197d6e388b3398a630c8a4ac8c8c
description: If you have nested object references and lookup fields, you can pull data from the contract record and related objects, such as accounts, opportunities, quotes, and custom lookup records. Context Service document templates support Data True-Up nested tokens.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Nested and Related Record Tokens in Data True-Up

If you have nested object references and lookup fields, you can pull data from the contract record and related objects, such as accounts, opportunities, quotes, and custom lookup records. Context Service document templates support Data True-Up nested tokens.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Data True-Up supports token processing for fields on related objects up to one level deep. To include related record fields in a document template, reference the objects by using nested token syntax and include the DT\_ prefix. Before you use a related object token, confirm that Data True-Up supports the referenced field types and validate the lookup or master-detail relationship.

## Format for Nested and Related Object Tokens

When a contract record is linked to related objects, you can reference the relationship in a template token. Here are some sample token expressions that illustrate typical usage.

- {{DT\_AccountName}} fetches the Account name associated with the contract.
- {{DT\_OpportunityAmount}} fetches the Opportunity amount from the opportunity linked via the SourceOpportunity lookup field.
- {{DT\_QuoteExpiryDate}} fetches the expiry date from a Quote record linked via a SourceQuote lookup field.
- {{DT\_CustomObjName}} fetches the name of the custom object linked to Contract via the CustomObj\_\_c lookup field.
    
    ![Contract attribute and field mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_dttrueup_custom.jpg)

When you use a related object token, use only single-level nested references. After generating a document or when related record data changes, run Data True-Up to fetch and synchronize related object values.

## Considerations for Related Object Tokens

- A token can reference a field on a record that’s directly related to the contract. It can’t reference a field on a record that’s related to that related record, such as `Contract.Account.Owner.Email`, even though it can reference `Contract.Account.Name`.
- Use related record fields that have data types supported by Data True-Up. See [Supported Data Type Fields for Data True-Up](https://help.salesforce.com/s/articleView?id=ind.supported_data_type_fields_for_data_true_up.htm&type=5&language=en_US).
- Make sure that the lookup or master-detail relationship exists and is set up correctly in Salesforce.
- Run Data True-Up after document generation or related record updates to fetch and sync related record values into the document.