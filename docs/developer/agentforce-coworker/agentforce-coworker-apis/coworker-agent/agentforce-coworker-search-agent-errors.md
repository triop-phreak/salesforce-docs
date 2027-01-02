---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1338bddf23241edd008970896628df34fbadbf350f812294af5f81ab1033e9bd
title: Errors
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker-apis/coworker-agent/agentforce-coworker-search-agent-errors.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-errors.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c52d3cda220fb3ab9e7d6747f20c35255e868c75a77f3e7b906461333923e294
products:
  - Agentforce
---
# Errors

A failed Coworker Agent API request returns an error status. The failure isn't a message in the message stream. A synchronous Send Message call returns the same status on the HTTP response. These rows are the cause names from the source.

## Error Statuses

| Cause                                                            | Status                                   |
| ---------------------------------------------------------------- | ---------------------------------------- |
| The model or a tool call timed out                               | `DEADLINE_EXCEEDED`                      |
| An upstream rate limit (HTTP 429)                                | `RESOURCE_EXHAUSTED`                     |
| An upstream authentication or authorization failure (401 or 403) | `UNAUTHENTICATED` or `PERMISSION_DENIED` |
| A reply that doesn't match a pending confirmation                | `FAILED_PRECONDITION`                    |
| An invalid request, such as an attachment message with no text   | `INVALID_ARGUMENT`                       |
| Any other failure                                                | `INTERNAL`                               |

## See Also

- [Send Messages](https://developer.salesforce.com/docs/data/agentforce-coworker/references/agentforce-coworker-api/agentforce-coworker-search-agent-messages.md)
