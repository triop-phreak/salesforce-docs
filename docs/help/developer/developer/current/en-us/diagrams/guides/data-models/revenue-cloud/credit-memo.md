---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cdcd28ff3b79be4691e84fc1e75051dec099f9b8cebaab7bb33ded7ea635a86
title: Credit Memo Data Model
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/diagrams/guides/data-models/revenue-cloud/credit-memo.md
canonical_url: https://developer.salesforce.com/docs/platform/data-models/guide/credit-memo.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b83df2e1bcc2aa798e3e5b3bd604f73886802a949fcac601a320e7260c8626bf
products:
  - Salesforce Platform
---
# Credit Memo Data Model

Entities and relationships to adjust invoices through credit amounts for returns, overcharges, or other billing discrepancies. Credit Memos are linked to Invoices to reduce amounts owed or to apply as future payment credits, ensuring proper adjustments to customer balances.

![Data model diagram for Credit Memo](https://developer.salesforce.com/media/revenue-cloud-credit-memo-042826.png)

_To view a higher-resolution version of this diagram, right-click (or Control-click on Mac) and select "Open Image in New Tab."_

[Customizable Lucidchart Template](https://lucid.app/lucidchart/editNewOrRegister/16fcedf0-2376-4256-ad33-ed6783dd4c66)

## Entities/Objects Included

Account, Credit Memo, Credit Memo Address Group, Credit Memo Invoice Application, Credit Memo Line, Credit Memo Line Invoice Line, Credit Memo Line Tax, Invoice, Invoice Line, Legal Entity, Sequence Policy

## More Info

- [Revenue Management](https://help.salesforce.com/s/articleView?id=ind.plan_your_revenue_cloud_implementation.htm&type=5)

## How Do I Read These Diagrams?

See [Salesforce Data Model Notation](https://developer.salesforce.com/docs/platform/data-models/guide/salesforce-data-model-notation.md).
