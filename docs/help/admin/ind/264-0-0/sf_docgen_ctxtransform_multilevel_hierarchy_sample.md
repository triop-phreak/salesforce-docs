---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7002cb720cf8968bddbbc6f27bf1f7b8360514a953a837672538b74a1e849a1e
title: JSON Output for Multilevel Hierarchy Transformation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_ctxtransform_multilevel_hierarchy_sample.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_ctxtransform_multilevel_hierarchy_sample.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5db7cc6ac97b2535e692d09bbcc4451d28cfd18f0dad5de85ded1010d0f10d96
description: This sample JSON output represents multilevel hierarchical quote and bundle data structured for document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# JSON Output for Multilevel Hierarchy Transformation

This sample JSON output represents multilevel hierarchical quote and bundle data structured for document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

```
{
  "QuoteId": "0Q0SG000001KUJ70AO",
  "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO",
  "relatedRecords": [
    {
      "ParentReference": "0Q0SG000001KUJ70AO",
      "UnitPrice": 699.99,
      "QuotelineItemId": "0QLSG0000039GBx4AM",
      "children": [
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 89.99,
          "QuotelineItemId": "0QLSG0000039GBv4AM",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBv4AM",
          "Quantity": 2.56,
          "Product": "EasyDye",
          "ParentQuoteLineItem": "0QLSG0000039GBx4AM"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 299.99,
          "QuotelineItemId": "0QLSG0000039GBu4AM",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBu4AM",
          "Quantity": 8.25,
          "Product": "Propylene Glycol",
          "ParentQuoteLineItem": "0QLSG0000039GBx4AM"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 299.99,
          "QuotelineItemId": "0QLSG0000039GBt4AM",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBt4AM",
          "Quantity": 3.78,
          "Product": "Fluid Film Corrosion Inhibitor",
          "ParentQuoteLineItem": "0QLSG0000039GBx4AM"
        }
      ],
      "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBx4AM",
      "Quantity": 1,
      "Product": "Data Center Bundle"
    },
    {
      "ParentReference": "0Q0SG000001KUJ70AO",
      "UnitPrice": 1499.99,
      "QuotelineItemId": "0QLSG0000039GAN4A2",
      "children": [
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 14.99,
          "QuotelineItemId": "0QLSG0000039GAM4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAM4A2",
          "Quantity": 1,
          "Product": "Keyboard",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 33.99,
          "QuotelineItemId": "0QLSG0000039GAL4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAL4A2",
          "Quantity": 1,
          "Product": "USB C multiport adapter hub with 4K HDMI",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 179.99,
          "QuotelineItemId": "0QLSG0000039GAH4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAH4A2",
          "Quantity": 1,
          "Product": "External Hard Drive",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 7.99,
          "QuotelineItemId": "0QLSG0000039GAJ4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAJ4A2",
          "Quantity": 1,
          "Product": "Mouse",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 199,
          "QuotelineItemId": "0QLSG0000039GAI4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAI4A2",
          "Quantity": 1,
          "Product": "Printer",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 9.99,
          "QuotelineItemId": "0QLSG0000039GAK4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAK4A2",
          "Quantity": 1,
          "Product": "Office 365",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 89.99,
          "QuotelineItemId": "0QLSG0000039GAR4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAR4A2",
          "Quantity": 1,
          "Product": "Noise-Canceling Headphones",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 15.26,
          "QuotelineItemId": "0QLSG0000039GAO4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAO4A2",
          "Quantity": 1,
          "Product": "Laptop Bag",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 79.99,
          "QuotelineItemId": "0QLSG0000039GAQ4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAQ4A2",
          "Quantity": 1,
          "Product": "Laptop Stand",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        },
        {
          "ParentReference": "0Q0SG000001KUJ70AO",
          "UnitPrice": 1049,
          "QuotelineItemId": "0QLSG0000039GAP4A2",
          "children": [],
          "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAP4A2",
          "Quantity": 1,
          "Product": "Laptop",
          "ParentQuoteLineItem": "0QLSG0000039GAN4A2"
        }
      ],
      "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GAN4A2",
      "Quantity": 1,
      "Product": "Laptop Productivity Bundle"
    },
    {
      "ParentReference": "0Q0SG000001KUJ70AO",
      "UnitPrice": 299.99,
      "QuotelineItemId": "0QLSG0000039GBw4AM",
      "children": [],
      "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBw4AM",
      "Quantity": 1,
      "Product": "Fluid Film Corrosion Inhibitor"
    },
    {
      "ParentReference": "0Q0SG000001KUJ70AO",
      "UnitPrice": 89.99,
      "QuotelineItemId": "0QLSG0000039GBy4AM",
      "children": [],
      "IdPath": "/0000000f21yf15g00251776309742657f187dfdcda58448c856e36bb5ceff8f1/0Q0SG000001KUJ70AO/0QLSG0000039GBy4AM",
      "Quantity": 1,
      "Product": "EasyDye"
    }
  ],
  "AccountName": "Sales Rep Luke Account",
  "Name": "DocumentationHierarchyQuote"
}
```