---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c872ccc8e470322565f1e34103b0a9f88272cc804ce29d5f6e30669177d78d7
title: Memory APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-memory-apis.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff5d3ac7a833035e06ecf2e69bb30e210374e8803e3a955351ff1316e3771aea
products:
  - Data 360
---
# Memory APIs

Create, update, read, and delete memory entries in Agent Memory (formerly Agent Context Engine). The Memory APIs let you curate profile facts, preferences, and custom category memories programmatically, alongside the memories that the automatic extraction pipeline generates.

**Base Path:** `/api/v1/agentic/memory` (JWT) or `/server/api/v1/agentic/memory` (mTLS)

**Authentication:** Bearer JWT token or mTLS client certificate

**Available in:** All editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## Endpoints

| Operation                                                          | Method   | URI                                 |
| ------------------------------------------------------------------ | -------- | ----------------------------------- |
| [Create or Update Memories](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memories.md) | `POST`   | `/api/v1/agentic/memory`            |
| [Delete Memories](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memories.md)           | `DELETE` | `/api/v1/agentic/memory`            |
| [List Memories](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-read-memories.md)               | `GET`    | `/api/v1/agentic/memory`            |
| [Get Memory](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory.md)                     | `GET`    | `/api/v1/agentic/memory/{memoryId}` |

For mTLS calls, add the `/server` prefix to the URI, such as `/server/api/v1/agentic/memory`.

## Common Query Parameters

The Memory APIs share these query parameters.

| Parameter    | Type   | Required    | Description                                                                                                                                                                                                                           |
| ------------ | ------ | ----------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| profile_id   | String | Conditional | Profile ID of the Individual or User. Required for profile-scoped categories, including `sys_PROFILE_FACT` and `sys_PROFILE_PREFERENCES`. When you provide `profile_id`, also provide `profile_type`.                                 |
| profile_type | String | Conditional | Type of profile. Values: `individual`, `employee`. `individual` maps to an Individual and `employee` maps to a User. Required when you provide `profile_id`.                                                                          |
| category     | String | Yes         | Memory category name. Standard categories use a `sys_` prefix, such as `sys_PROFILE_FACT` and `sys_PROFILE_PREFERENCES`. Custom categories use no prefix. Optional for List Memories and Get Memory, which default to `PROFILE_FACT`. |

## Request Headers

| Header               | Required | Description                                                                                                |
| -------------------- | -------- | ---------------------------------------------------------------------------------------------------------- |
| Authorization        | Yes      | Bearer JWT token. For mTLS calls, use a client certificate instead.                                        |
| agent_id             | No       | Registered agent API name. When provided, Data 360 resolves the data space from the agent's configuration. |
| x-sfdc-cdp-tenant-id | No       | Tenant key in `a360/env/uuid` format. Required for mTLS calls.                                             |
| x-sfdc-dataspace     | No       | Data space. Used for mTLS calls when `agent_id` is absent.                                                 |

## Memory Entry

| Field    | Type   | Description                                                                                            |
| -------- | ------ | ------------------------------------------------------------------------------------------------------ |
| memoryId | String | System-generated memory identifier.                                                                    |
| content  | String | Memory text. Empty for deleted entries.                                                                |
| metadata | Map    | String key-value pairs. Read endpoints return metadata only when you set `include_metadata` to `true`. |

### Metadata

Metadata keys are opaque. Data 360 stores them as you send them and returns them on reads. These keys are reserved.

| Key                | Format         | Description                                 |
| ------------------ | -------------- | ------------------------------------------- |
| confidence_score   | Numeric string | Confidence in the memory, such as `"0.92"`. |
| valid_to_timestamp | ISO 8601       | Date and time when the memory expires.      |

A malformed value for a reserved key returns `400`. On reads, metadata can also include system keys such as `created_date`, `provenance`, and `agent_identifier`.

## Considerations

- Updating a memory replaces it. Data 360 deactivates the existing entry and creates a new active entry with a new `memoryId`.
- A single create or update request can mix new entries and updates.
- Deletion is permanent. You can't undo it.

## See Also

- [Memory Management](https://developer.salesforce.com/docs/data/agentic-memory-context/guides/agentic-memory/agentic-memory-memory-management.md)
- [Memory Category APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md)
