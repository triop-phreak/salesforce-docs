---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64b451d7517c55659f538731628e9d8ba272edeaba235c4eb60b8487652118c2
title: Transaction Payment Updates Response Link
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/nonprofit-cloud/guides/fundraising/responses/connect-responses-transaction-payment-updates-response-link.md
canonical_url: https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-transaction-payment-updates-response-link.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 530c45ba01486f153c7fa8f8533d770e78215833e92a23a6c070cf6c22015b80
products:
  - Nonprofit
---

# Transaction Payment Updates Response Link

Output representation of the links to the response object for the transaction payment updates.

## Sample Response



```nolang
{
  "gifttransaction": {
    "href": "/services/data/vXX.X/sobjects/sObject/...",
    "id": "string"
  }
}
```

| Property Name      | Type                                             | Description                           | Filter Group and Version | Available Version |
| ------------------ | ------------------------------------------------ | ------------------------------------- | ------------------------ | ----------------- |
| `gift​transaction` | [Link Details](https://developer.salesforce.com/docs/industries/nonprofit-cloud/guide/connect-responses-link-detail.md) | Link to the gift transaction details. | Small, 60.0              | 60.0              |
