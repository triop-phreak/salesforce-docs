---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 58d69f7301c77fd1e885e410a968b884edb69a24b50b93530401582b61f4c603
title: Memory Management
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/guides/agentic-memory/agentic-memory-memory-management.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/guide/agentic-memory-memory-management.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7eac23ff3dbb49135bde811828f0108d298986cc7dbcbd9102dd42aecea27ff8
products:
  - Data 360
---
# Memory Management

Create, retrieve, update, and delete memory entries programmatically using the Memory Management APIs. These APIs supplement the automatic extraction pipeline by enabling you to curate knowledge manually. They also serve as the underlying mechanism for UI-based memory curation where users view, edit, and delete facts and preferences.

> **Note:** Memory Management APIs operate alongside the automatic extraction pipeline. Both can write to the same scope. For endpoint details, request schemas, and complete field reference, see [Memory APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-apis.html).

## API and Pipeline Interaction

When both the Memory Management API and the automatic extraction pipeline write to the same scope, these behaviors apply.

- **API writes take priority:** The system cancels any active extraction batch for that scope when an API write occurs.
- **Pipeline re-runs:** The extraction pipeline re-runs with the updated state on its next cycle.
- **Entry tagging:** API-created entries are tagged with author type `USER_API` to distinguish them from system-generated entries.

## Considerations

- Data 360 scopes each entry to one memory category. Profile-scoped categories, such as `sys_PROFILE_FACT`, also scope each entry to one individual or user.
- You can't create conversation-scoped memories using the API. The `conversationId` scope is reserved for system-generated summaries.
- Expired entries aren't physically deleted. To set when an entry expires, use the `valid_to_timestamp` metadata key.
- Data 360 stores metadata keys as you send them, with no type validation. The exceptions are the reserved `confidence_score` and `valid_to_timestamp` keys.
- Updating an entry replaces it. Data 360 deactivates the existing entry and creates a new active entry with a new memory ID.
- Deletion is permanent and you can't undo a deletion.

## See Also

- [Memory APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-apis.html)
