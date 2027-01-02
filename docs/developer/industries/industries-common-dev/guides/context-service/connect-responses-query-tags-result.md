---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7c265637772fefcb945db6c61290c5b182b30eb6dc999524e8ff34e21fc7a84f
title: Query Tags Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/industries-common-dev/guides/context-service/connect-responses-query-tags-result.md
canonical_url: https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-query-tags-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 705d89ee2fa8f05bedb45b210d1dc1a88b862393c55f9a4f489e7b1d5b742553
products:
  - Industry Solutions
---

# Query Tags Result

Output representation of the results when querying context tags.

| Property Name | Type                                                                                 | Description                                                                    | Filter Group and Version | Available Version |
| ------------- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------ | ------------------------ | ----------------- |
| `isDone`      | Boolean                                                                              | Indicates whether the tag query process is complete `(true)` or not `(false)`. | Small, 59.0              | 59.0              |
| `isSuccess`   | Boolean                                                                              | Indicates if the query was successful `(true)` or not `(false)`.               | Small, 59.0              | 59.0              |
| `queryResult` | [Map\<String, ContextTagDataRepresentation>>](https://developer.salesforce.com/docs/industries/industries-common-dev/guide/connect-responses-context-tag-data.md) | Contains a mapping of each queried tag to its results.                         | Small, 59.0              | 59.0              |
