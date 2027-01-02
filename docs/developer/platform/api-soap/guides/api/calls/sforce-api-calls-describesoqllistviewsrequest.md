---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 80eb1654dbd8e0abf3573cb652ca71ec4f336950b7890f1f23526f8bb3afacd9
title: DescribeSoqlListViewsRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-describesoqllistviewsrequest.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewsrequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a63e6a9b327705b180f7becec1be49e476c40719f0248a3823edaeb17ea86bdc
products:
  - Salesforce Platform
---

# DescribeSoqlListViewsRequest

Use the `DescribeSoqlListViewsRequest` object with `describeSoqlListViews()` to retrieve information about a list view.

| Required Editions                |
| -------------------------------- |
| Available in: Salesforce Classic |
| Available in:                    |

The `DescribeSoqlListViewsRequest` object has the following properties:

| Name             | Type                                                                                                      | Description                                                  |
| ---------------- | --------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| `listViewParams` | [DescribeSoqlListViewParams](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-describesoqllistviewparams.md#describesoqllistviewparams)[] | A list of parameters that specify the list view to describe. |
