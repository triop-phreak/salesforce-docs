---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbca8d3343434f081c25d963118620d6a2540b16751412afd04620ce2a7c55f8
title: "Example: Generating a Proposal from a Quote by Using Context Service"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_con_service_usecase_two.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_con_service_usecase_two.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2c6152dcc695e1fa8c6f37f812c72cfb6409d5150f9a62ee1d042a086af0f0
description: Review the context definition structure, mapping, and JSON output that illustrate how Context Service can support proposal generation from a Quote record. It includes possible elements such as account details, billing information, product line items, and a company logo.
products:
  - Salesforce Document Generation
release: "264"
---
# Example: Generating a Proposal from a Quote by Using Context Service

Review the context definition structure, mapping, and JSON output that illustrate how Context Service can support proposal generation from a Quote record. It includes possible elements such as account details, billing information, product line items, and a company logo.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

A sales rep needs to generate a customer proposal that includes billing address, quote summary, product line items, and a company logo. The rep wants the proposal document to dynamically reflect data from the Quote, QuoteLineItem, and related Product records.

Using Context Service, you can structure and map the necessary data through context definitions and mappings. These definitions and mappings are then referenced in a document template via context tokens. The result is a reusable and scalable solution for generating personalized proposal documents.

## Context Definition Structure

This table shows example nodes, attributes, and their purpose when defining a context structure for contract documents.

  
| Node | Attribute | Purpose |
| --- | --- | --- |
| Quote | AccountName | Show the customer account name |
| Quote | Name | Show the quote name or number |
| Quote | TotalPrice | Include total quote amount |
| Quote | QuoteId | Reference the unique quote ID |
| Quote | IMG\_Logo\_src | Show the company logo in the proposal |
| Quote | Country | Include billing country |
| Quote | PostalCode | Include billing postal code |
| Quote | State | Include billing state |
| Quote | City | Include billing city |
| Quote | Street | Include billing street address |
| Product | Product | Show the name of the quoted product |
| Product | Quantity | Display quantity per product |
| Product | UnitPrice | Show price per unit of product |
| Product | Amount | Show total amount per line item |

![Mapping to generate a proposal document from a Quote record.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-document_generation_salesforce-264-0-0-production-enus/7e43c5a4-2853-432a-a8cf-df96d1011ebb/document_generation_salesforce/images/sf_docgen_context_service_usecase_two.png)

Context Mapping Example

This example reflects a mapping where the Quote node is mapped to a mix of direct fields and nested objects such as Account.Account.Name and IMGQ3Contract.JPEG\_\_c. The QuoteLineItem node provides line-item-level data, and the Product node (referenced via QuoteLineItem.Product2) completes the data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8761e296">Context Attribute</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8761e299">Mapped Field in Salesforce</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8761e302">Token Format in Template</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">AccountName</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.Account.Account.Name</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{AccountName}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Name</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.Name</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{Name}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">TotalPrice</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.TotalPrice</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{TotalPrice}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">QuoteId</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.Id</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{QuoteId}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">IMG_Logo_src</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.IMGQ3Contract.JPEG__c</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{IMG_Logo}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Country</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.BillingCountry</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{Country}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">PostalCode</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.BillingPostalCode</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{PostalCode}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">State</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.BillingState</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{State}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">City</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.BillingCity</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{City}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Street</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">Quote.BillingStreet</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{Street}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Product</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">QuoteLineItem.Product2.Name</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">
              <p>{{#Products}}{{Product}}</p>
              <p style="margin-bottom:0;">{{/Products}}</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Quantity</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">QuoteLineItem.Quantity</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{Quantity}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">UnitPrice</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">QuoteLineItem.UnitPrice</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{UnitPrice}}</td>

          </tr>
          <tr class="">
            <td data-label="Context Attribute" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e296 ">Amount</td>

            <td data-label="Mapped Field in Salesforce" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e299 ">QuoteLineItem.TotalPrice</td>

            <td data-label="Token Format in Template" class="slds-cell-wrap" style="vertical-align:top;" headers="d8761e302 ">{{Amount}}</td>

          </tr>
        </tbody>
      </table>

Sample JSON Output

```
{
  "AccountName": "Acme Corporation",
  "Name": "Q-2025-0421",
  "TotalPrice": 18000,
  "IMG_Logo: {
  		"src: 0697x00000XYZ123"
}
  "Country": "USA",
  "PostalCode": "10001",
  "State": "NY",
  "City": "New York",
  "Street": "123 Main St",
  "Products": [
    {
      "Product": "GenWatt Diesel 1000kW",
      "Quantity": 2,
      "UnitPrice": 8000,
      "Amount": 16000
    },
    {
      "Product": "Shipping",
      "Quantity": 1,
      "UnitPrice": 2000,
      "Amount": 2000
    }
  ]
}
```