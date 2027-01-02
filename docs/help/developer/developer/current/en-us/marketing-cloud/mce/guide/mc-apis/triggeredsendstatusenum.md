---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: edb44b031d59c218756f63c450b69bb66c45b4d747b7a4ba7d676f349ea75536
title: TriggeredSendStatusEnum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/triggeredsendstatusenum.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsendstatusenum.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 62f9934384295bece0a5c213e021aa29ba16d5fa791d9d8c563c7b8206119b7f
products:
  - Marketing Cloud Engagement
---
# TriggeredSendStatusEnum

The lifecycle states of a triggered send on a triggered send definition.

## Values

| Name       | Description                                                                                                                                                                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Active`   | Represents a triggered send that’s currently sending messages. Allow a `TriggeredSendDefinition` to receive and send `TriggeredSends`.                                                                                                                                                                                                      |
| `Canceled` | Indicates that the triggered send exists but doesn't accept any new triggered send calls. This status represents a triggered send with sends that were canceled by the account owner. This property relates to the archive status of a triggered send. Once a triggered send has this status, it can’t revert to active or inactive status. |
| `Deleted`  | Indicates that the subscriber has been deleted.                                                                                                                                                                                                                                                                                             |
| `Inactive` | Indicates that a subscriber address isn’t currently being used.                                                                                                                                                                                                                                                                             |
| `Moved`    | Indicates that the triggered send moved to a new location.                                                                                                                                                                                                                                                                                  |
| `New`      | Indicates that the status of the triggered send is new.                                                                                                                                                                                                                                                                                     |

## Related Items

- [TriggeredSendDefinition](https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/triggeredsenddefinition.md)
