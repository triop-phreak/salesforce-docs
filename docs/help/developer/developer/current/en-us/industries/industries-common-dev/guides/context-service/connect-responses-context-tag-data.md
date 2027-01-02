---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 68f79580049a9083947b0c0b889005a84384cade8b8089c31067c656ceef2eaf
title: Context Tag Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-context-tag-data.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-tag-data.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 58790ee4c517abf5052bf7b7b869fc30d40864ce9b753ddcb36694f6afeac8b6
products:
  - Industry Solutions
---

# Context Tag Data

Output representation of context tag data.

| Property Name | Type                                                | Description                                                                                             | Filter Group and Version | Available Version |
| ------------- | --------------------------------------------------- | ------------------------------------------------------------------------------------------------------- | ------------------------ | ----------------- |
| `dataPath`    | String[]                                            | The path in the context data structure to the tag's location.                                           | Small, 59.0              | 59.0              |
| `tagValue`    | [Object](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/responses/connect-responses-query-tags.md) | The value of the tag, which can be nested if the tag corresponds to an object with multiple attributes. | Small, 59.0              | 59.0              |
