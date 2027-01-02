---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4e5e1a5c9bfd37e0dfd8c4f1badc49b768460d6db284b1b74c45aecd2fd624a2
title: ConnectApi.CreditMemoLineApplyInput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-credit-memo-line-apply.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-line-apply.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ebb536a41a2c2e8b131b6ab7512f64e4a90a1f742759fddab076a049b384833b
products:
  - Revenue Cloud
---

# ConnectApi.CreditMemoLineApplyInput

Input representation of the details of the request to apply a credit memo line to an invoice line.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`applyCreditDetails`|List\<[`ConnectApi.CreditDetailsApplyInput`](https://developer.salesforce.com/docs/revenue/revenue-management/guide/apex-connectapi-input-credit-memo-line-application.md)>|List of one or more applications to apply the credit memo line for. Each application represents an invoice line that’s credited by using the balance of the specified credit memo line.|Required|62.0|
|`creditMemoLineId`|String|ID of the credit memo line record.|Required|62.0|

