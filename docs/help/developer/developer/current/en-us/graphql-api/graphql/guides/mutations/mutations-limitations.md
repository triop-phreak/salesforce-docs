---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc35faae64cf41e67a1abe84bcedb2f59689c89e04d1852c510f46bc304571a3
title: Mutations Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/graphql-api/graphql/guides/mutations/mutations-limitations.md
canonical_url: https://developer.salesforce.com/docs/platform/graphql/guide/mutations-limitations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0157fa0f384abc4564a8fcf8ecf24e046636009ef6057f761753badcd64f05fb
products:
  - Salesforce Platform
---
# Mutations Limitations

| AVAILABLE API VERSION               |
| ----------------------------------- |
| Beta v59.0–65.0                     |
| Generally available v66.0 and later |

Consider these limitations for mutations.

- Creating a record with child relationships isn’t currently supported.
- Multiple dependent operations like creating an account hierarchy can either all execute successfully or not at all.
- The [GraphQL wire adapter](https://developer.salesforce.com/docs/platform/graphql/wire/graphql-wire-lwc.md) supports mutations in API v66.0 and later.
- In API v59.0–65.0, the `RecordUpdatePayload` type includes only a `success` field returning `true` or `false` to denote if the update is successful.

## See Also

[Feature Limitations of Offline GraphQL](https://developer.salesforce.com/docs/atlas.en-us.mobile_offline.meta/mobile_offline/use_graphql_limitations.htm)
