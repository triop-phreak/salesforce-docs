---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e45cbdca4a22f0b6cc86d8b933111df1362e8fa431ddfcb172e2833f0adf9fac
title: Context Data Record Status
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-context-data-record-status.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-data-record-status.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cc7f47a09cecb0f4270866e1dd75f1bb78b9b600140f433479289f02be2ad9a9
products:
  - Industry Solutions
---

# Context Data Record Status

Output representation of context data record status.

| Property Name      | Type                                                  | Description                                   | Filter Group and Version | Available Version |
| ------------------ | ----------------------------------------------------- | --------------------------------------------- | ------------------------ | ----------------- |
| `contextErrors`    | [Context Error](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-error.md)[] | List of context errors.                       | Small, 59.0              | 59.0              |
| `dataPath`         | String[]                                              | Path of the data.                             | Small, 59.0              | 59.0              |
| `processingStatus` | String                                                | Processing status of the context data record. | Small, 59.0              | 59.0              |
