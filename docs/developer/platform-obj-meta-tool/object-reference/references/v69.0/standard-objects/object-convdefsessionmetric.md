---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2bd3b5d170db74a683c26966061db2473f176910abb5ff9c95aace761dba241b
title: ConvDefSessionMetric
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-convdefsessionmetric.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-convdefsessionmetric.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 91e5df66e1fb3ade429ad076f6337a9c5ef82373880fcf3ada78fa3801da5735
products:
  - Salesforce Platform
---

# ConvDefSessionMetric

Represents a set of session-level metrics for a conversation definition. It captures data, such as message counts, dialog interactions, NLP intent requests, article selections, choice selections, transfer wait time, and whether the session was dropped. The metrics are associated with a parent conversation session record.

## Version

Introduced in API version 53.0.

## Supported Calls

`delete()`, `describeSObjects()`, `retrieve()`

## Fields

### ArticleChosenCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of articles selected by the user during the conversation session.

### ChoiceSelectionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of choices that the end user made.

### GlobalChoiceSelectionCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of choices made by the end user from global options.

### InputMessageCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of input messages made by the user.

### InterruptedDialogCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of dialogs where the flow was prematurely transferred away by a redirect.

### LastDialog

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The last visited dialog when the session ended.

### LastDialogName

- **Type:** string
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The name of the last dialog reached during the conversation session.

### NlpIntentRequestCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of NLP requests submitted.

### NlpIntentRequestHitCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of NLP requests that were matched.

### OutputMessageCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of messages output to the user.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Reference to the ConversationDefinitionSession record that owns this session metric. This is a relationship field.
- **Relationship name:** Parent
- **Relationship type:** masterdetail
- **Refers to:** ConversationDefinitionSession

### StartedDialogCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of dialogs triggered.

### TransferWaitTime

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 53.0
- **Description:** The duration in seconds between when the client initiated a transfer and when the agent accepted the transfer.

### WasSessionDropped

- **Type:** boolean
- **Properties:** Defaulted on create, Filter, Group, Sort
- **Description:** Indicates whether the conversation session was dropped before reaching a normal completion state.

