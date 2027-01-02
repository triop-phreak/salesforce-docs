---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb643237172d3e06245c14e00d6d5d45c8361e626772c1ded2bef5214d873fec
title: UndeleteResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-undelete-undeleteresult.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-undelete-undeleteresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d68297536ee65b7d4ea3f41f6921a8efa13d7197dab76cc7c783f55b8c615c5
products:
  - Salesforce Platform
---

# UndeleteResult

The [`undelete()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-undelete.md) call returns an undeleteResult object with the following properties:

| Name      | Type    | Description                                                                                                                        |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `Id`      | ID      | ID of the record being undeleted.                                                                                                  |
| `success` | boolean | Indicates whether the undelete was successful (`true`) or not (`false`).                                                           |
| `errors`  | Error[] | If an error occurred during the `undelete()` call, an array of one or more Error objects providing the error code and description. |
