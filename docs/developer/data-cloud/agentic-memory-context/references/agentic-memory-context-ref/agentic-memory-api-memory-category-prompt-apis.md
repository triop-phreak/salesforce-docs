---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e334b918df7050a3a76aaccdbe8dcc741f828bcdfd0ff79f5c9cfa349da8963
title: Memory Category Prompt APIs
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/data-cloud/agentic-memory-context/references/agentic-memory-context-ref/agentic-memory-api-memory-category-prompt-apis.md
canonical_url: https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-prompt-apis.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5c7a3f3ce92ca2f743e0ac066edca4e56944c12ec69930bb1fef939166bc194
products:
  - Data 360
---
# Memory Category Prompt APIs

Create and manage the curation prompts for custom memory categories with the Memory Category Prompt APIs. A prompt holds the instructions that tell the extraction pipeline what to capture from a conversation into a category. When you associate an active prompt with a category, curation into that category starts.

**Base Path:** `/services/data/v{version}/ssot/agentic/memory-category/prompts`

**Authentication:** Bearer access token

**Available in:** All editions supported by Data 360. See [Data 360 edition availability](https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&type=5).

## Endpoints

| Operation                                                                            | Method   | URI                                                                         |
| ------------------------------------------------------------------------------------ | -------- | --------------------------------------------------------------------------- |
| [List Memory Category Prompts](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-list-memory-category-prompts.md)   | `GET`    | `/services/data/v{version}/ssot/agentic/memory-category/prompts`            |
| [Get Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-get-memory-category-prompt.md)       | `GET`    | `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}` |
| [Create Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-create-memory-category-prompt.md) | `POST`   | `/services/data/v{version}/ssot/agentic/memory-category/prompts`            |
| [Update Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-update-memory-category-prompt.md) | `PATCH`  | `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}` |
| [Delete Memory Category Prompt](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-delete-memory-category-prompt.md) | `DELETE` | `/services/data/v{version}/ssot/agentic/memory-category/prompts/{promptId}` |

## Request Headers

| Header        | Required | Description                                          |
| ------------- | -------- | ---------------------------------------------------- |
| Authorization | Yes      | Bearer access token with the `cdp_api` OAuth scope.  |
| Content-Type  | Yes      | `application/json`. Required for `POST` and `PATCH`. |

## Prompt Object

| Field            | Type    | Description                                                                                                 |
| ---------------- | ------- | ----------------------------------------------------------------------------------------------------------- |
| id               | String  | Prompt record ID. Read-only.                                                                                |
| name             | String  | API name. Derived from `label` when you create the prompt. Read-only.                                       |
| label            | String  | Prompt label. Can't contain spaces.                                                                         |
| promptContent    | String  | Curation instructions. Returned HTML-encoded. For example, an apostrophe (`'`) is returned as `&#39;`.      |
| isActive         | Boolean | Whether the extraction pipeline uses the prompt for curation. `false` when you create the prompt.           |
| memoryCategory   | Object  | Associated category, with `id`, `name`, and `label`. Absent until you associate the prompt with a category. |
| promptDef        | Object  | Underlying prompt definition, with `id`. Read-only.                                                         |
| createdBy        | Object  | User who created the prompt. Read-only.                                                                     |
| createdDate      | String  | Date and time the prompt was created. Read-only.                                                            |
| lastModifiedBy   | Object  | User who last modified the prompt. Read-only.                                                               |
| lastModifiedDate | String  | Date and time the prompt was last modified. Read-only.                                                      |

## Considerations

- Errors return an array of objects, each with `errorCode` and `message`.
- Write prompts that include what to capture, what to exclude, and the level of detail you want. The quality of custom memories depends on the prompt.
- To pause curation into a category without deleting anything, set `isActive` to `false` on its prompt.

## See Also

- [Custom Memory Categories](https://developer.salesforce.com/docs/data/agentic-memory-context/guides/agentic-memory/agentic-memory-custom-memory-categories.md)
- [Memory Category APIs](https://developer.salesforce.com/docs/data/agentic-memory-context/references/agentic-memory-context-api-ref/agentic-memory-api-memory-category-apis.md)
