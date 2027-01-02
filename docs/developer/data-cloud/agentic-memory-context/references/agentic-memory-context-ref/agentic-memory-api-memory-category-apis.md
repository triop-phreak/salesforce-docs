---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 931f56ceed287e6477e0a6b9ce5b3bbd01417eed718b22ea4736a21d0feef4d9
title: Memory Category APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-memory-category-apis.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c5e894e72a0a95e1ea1731f89abbfa594d6bb6acc87fa285524b7f94785762d
products:
  - Data 360
---
# Memory Category APIs

Create and manage custom memory categories with the Memory Category APIs. A memory category is a named bucket that the extraction pipeline writes curated memories to, such as service commitments or accessibility needs. To start curation into a category, associate an active prompt with it by using the [Memory Category Prompt APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md).

**Base Path:** `/services/data/v{version}/ssot/agentic/memory-category`

**Authentication:** Bearer access token

**Available in:** All editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

> **Note:** These endpoints manage custom categories only. Standard `sys_` categories, such as `sys_PROFILE_FACT`, aren't available through these endpoints.

## Endpoints

| Operation                                                              | Method   | URI                                                                           |
| ---------------------------------------------------------------------- | -------- | ----------------------------------------------------------------------------- |
| [List Memory Categories](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-list-memory-categories.md) | `GET`    | `/services/data/v{version}/ssot/agentic/memory-category`                      |
| [Get Memory Category](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory-category.md)       | `GET`    | `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}` |
| [Create Memory Category](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memory-category.md) | `POST`   | `/services/data/v{version}/ssot/agentic/memory-category`                      |
| [Update Memory Category](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category.md) | `PUT`    | `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}` |
| [Delete Memory Category](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memory-category.md) | `DELETE` | `/services/data/v{version}/ssot/agentic/memory-category/{memoryCategoryName}` |

## Request Headers

| Header        | Required | Description                                         |
| ------------- | -------- | --------------------------------------------------- |
| Authorization | Yes      | Bearer access token with the `cdp_api` OAuth scope. |
| Content-Type  | Yes      | `application/json`. Required for `POST` and `PUT`.  |

## Memory Category Object

| Field                | Type    | Description                                                                                                                                                                                     |
| -------------------- | ------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| id                   | String  | Record ID. Read-only. You can't use the record ID in the URI. Use `memoryCategoryName` instead.                                                                                                 |
| memoryCategoryName   | String  | Unique API name. Contains only letters, numbers, and underscores. Must start with a letter. Can't end with an underscore, contain two consecutive underscores, or start with `sys_`. Immutable. |
| label                | String  | Display label. 1–80 characters.                                                                                                                                                                 |
| description          | String  | Description of what the category holds.                                                                                                                                                         |
| dataspaceName        | String  | Data space that the category belongs to. Default: `default`.                                                                                                                                    |
| lifetime             | String  | Memory lifetime. Values: `DECAYING`, `DURABLE`. Default: `DECAYING`. Immutable.                                                                                                                 |
| decayDurationSeconds | Integer | Decay window for memories in seconds. Must be 0 or greater. Use `0` for `DURABLE` categories. Immutable.                                                                                        |
| status               | String  | Provisioning status. Read-only. Values: `ACTIVE`, `ERROR`.                                                                                                                                      |
| type                 | String  | Category type. Read-only. Value: `EXTERNAL` for customer-created categories.                                                                                                                    |
| createdBy            | Object  | User who created the category. Read-only.                                                                                                                                                       |
| createdDate          | String  | Date and time the category was created. Read-only.                                                                                                                                              |
| lastModifiedBy       | Object  | User who last modified the category. Read-only.                                                                                                                                                 |
| lastModifiedDate     | String  | Date and time the category was last modified. Read-only.                                                                                                                                        |

## Considerations

- Request bodies are strictly parsed. An unknown field, including `status`, returns `400 JSON_PARSER_ERROR`.
- Errors return an array of objects, each with `errorCode` and `message`.
- A category has no activation setting. Curation into a category starts when you associate an active prompt with it. See [Update Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category-prompt.md).

## See Also

- [Custom Memory Categories](https://developer.salesforce.com/docs/data/agentic-memory-context/guides/agentic-memory/agentic-memory-custom-memory-categories.md)
- [Memory Category Prompt APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.md)
