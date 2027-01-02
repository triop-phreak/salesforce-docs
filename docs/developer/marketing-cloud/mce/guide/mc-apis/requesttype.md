---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 316d48fd1f2db18f74cc52a5963607c9d4a1d2e15aae06c3ad319dc37b3e8852
title: RequestType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/requesttype.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/requesttype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66da0155ce6c9d4273ce6c1e9c878386260e05c876ef89eba400cd53e3ee1b3f
products:
  - Marketing Cloud Engagement
---
# RequestType

The processing mode for a SOAP API call (immediate synchronous handling versus queued asynchronous handling).

## Values

| Name           | Description                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| `Asynchronous` | The request is queued for processing. Responses are delivered to a response endpoint such as an email address or callback URL. |
| `Synchronous`  | The request is processed immediately after submission, and the result is returned when processing completes.                   |

## Related Items

- [CreateOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/createoptions.md)
- [PerformOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/performoptions.md)
- [RetrieveOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/retrieveoptions.md)
- [UpdateOptions](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/updateoptions.md)
