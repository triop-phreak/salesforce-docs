---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58b3a6fa7832efa5d75ed4d5ac073622b400098ac7b248210bced305e3c397d8
title: Omniscript
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/discovery-framework/connect-resources-store-discovery-framework-structure.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-resources-store-discovery-framework-structure.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7cf363a18f135d36bdef99b698b3aeb1dee84f0702e740fdf8e37853780cf548
products:
  - Industry Solutions
---

# Omniscript

Get the discovery framework structure stored as OmniProcess.

Use this API to get the assessment form layout and submit the assessment data through any custom-built UI. You can show the questionnaire form, capture assessment responses, and save the assessment.

## Resource



```nolang
/connect/omniscript/{omniScriptId}
```

The `omniScriptId` property is the ID of the Omniscript to get the discovery framework structure stored as an OmniProcess.

## Resource Example



```nolang
https://{yourInstance}.salesforce.com/services/data/v60.0/connect/omniscript/CREDIT_CARD_DISPUTE_TRANSACTION_ENGLISH_1?customType=DiscoveryFramework
```

{yourInstance} is the domain name of your Salesforce instance.

## Available Version

60.0

## HTTP Methods

GET

## Request Parameters for GET

| Parameter Name | Type   | Description                                                  | Required or Optional | Available Version |
| -------------- | ------ | ------------------------------------------------------------ | -------------------- | ----------------- |
| `customType`   | String | Custom type of Omniscript. For example, Discovery Framework. | Required             | 60.0              |

## Response Body for GET

[Omniscript Output](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-omniscript-output.md)
