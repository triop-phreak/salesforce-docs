---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: db4bbb86b54768c8e6bf170bc5bba45f12f96becc8fc590fc81708339abebb9a
title: InvalidateSessionsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-invalidatesessions-result.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-invalidatesessions-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 34084f601bc86984dd4fb7c836d0db860aee468e7ebcb802ba5c15eec0dd8c8f
products:
  - Salesforce Platform
---

# InvalidateSessionsResult

The `invalidateSessions()` call returns an array of LogoutResult objects.

See [`invalidateSessions()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-invalidatesessions.md).

Each LogoutResult object has these properties.

| Name      | Type    | Description                                                                                                                                                                              |
| --------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `success` | boolean | Indicates whether the session was successfully terminated (`true`) or not (`false`).                                                                                                     |
| `errors`  | Error[] | If an error occurred during the call, an array of one or more [Error](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-concepts-core-data-objects.md#error) objects. Each object contains an error code and description. |
