---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa706f0a897be284bc0e80dfba4a7fa80ba1adf8ddcdb0f575299e6e64f731d2
title: getServerTimestampResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-getservertimestamp-getservertimestampresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getservertimestamp-getservertimestampresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70c6f40161ecc9dac007da16daee26ff1c421e83666693abe82d2ff0c66490f3
products:
  - Salesforce Platform
---

# getServerTimestampResult

Returns a `GetServerTimestampResult` object.

The [`getServerTimestamp()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-getservertimestamp.md) call returns a `GetServerTimestampResult` object, which has the following properties:

| Name        | Type     | Description                                                                    |
| ----------- | -------- | ------------------------------------------------------------------------------ |
| `timestamp` | dateTime | System timestamp of the API when the `getServerTimestamp()` call was executed. |
