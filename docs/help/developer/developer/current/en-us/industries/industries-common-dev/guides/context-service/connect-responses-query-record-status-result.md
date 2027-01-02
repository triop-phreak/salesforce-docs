---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6183ec684499734aedc5d4bef8e65057b8afa2a0d98c330cc9953a77e6278258
title: Query Record Status Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-query-record-status-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-record-status-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 819edcaeb6ef2cd6d598350f0891c49e605bec8557b193a679cf71972764444a
products:
  - Industry Solutions
---

# Query Record Status Result

Output representation of query result status of context data records.

| Property Name               | Type                                                                            | Description                                                                                                    | Filter Group and Version | Available Version |
| --------------------------- | ------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `contextRecordStatusListId` | String                                                                          | Unique ID associated with the list of context record status required for Lightning Data Service.               | Small, 59.0              | 59.0              |
| `isSuccess`                 | Boolean                                                                         | Indicates whether the status retrieval of context data query records was successful `(true)` or not `(false)`. | Small, 59.0              | 59.0              |
| `queryResult`               | [Context Data Record Status](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-data-record-status.md)[] | List containing the status of the queried context data records.                                                | Small, 59.0              | 59.0              |
