---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 72abe2e3fa9eeae4ae37e78b3826702c0d59a2f9c2e4ea6f96b6fae96a88ab9e
title: DescribeSoqlListViewParams
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesoqllistviewparams.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewparams.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c291509b401a8208eef67029eddc2ee7b144066639d1fc98b313e59a2f74cc0
products:
  - Salesforce Platform
---

# DescribeSoqlListViewParams

Use the `DescribeSoqlListViewParams` object with [`describeSoqlListViews()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviews.md#describesoqllistviews) to retrieve the SOQL from a list view.

The `DescribeSoqlListViewParams` object has the following properties:

| Name                | Type   | Description                                           |
| ------------------- | ------ | ----------------------------------------------------- |
| `developerNameOrId` | string | The list view’s ID or fully qualified developer name. |
| `sobjectType`       | string | The API name of the sObject for the list view.        |
