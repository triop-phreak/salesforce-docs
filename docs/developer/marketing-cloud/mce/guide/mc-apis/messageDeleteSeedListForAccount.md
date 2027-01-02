---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 89347d813b85c8154afb7b930e7de5a98261e1141a0e63d04f7faa4ec0db5089
title: DELETE /messaging/v1/email/seed-lists/{id}
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-apis/messageDeleteSeedListForAccount.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageDeleteSeedListForAccount.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 492e64f1e55527dbc167c78007e7a0a37c8e2a0101107292b11fa232ccd496b4
products:
  - Marketing Cloud Engagement
---
# DELETE /messaging/v1/email/seed-lists/{id}

Deletes a seed list from an account. The MID is used from authentication. Make sure that:

- The MID is activated for MCSeedList.
- The Principal has AppId associated with it to validate that a partner is calling in.
- The AppId is associated with the seed-list guid (one partner can't update the seed-list of another partner).

If a seed-list GUID exists, this method inactivates all seeds in it.

## Response

| Status | Description |
| ------ | ----------- |
| 204    | No content. |

### Validation Failure Scenarios

| HTTP Status | Description                                                |
| ----------- | ---------------------------------------------------------- |
| 400         | `{id} isn't a valid SeedList ID.`                          |
| 400         | `Cannot find seed-list with this id: {id}.`                |
| 404         | `The seed-list id (GUID) doesn't belong to the PartnerId.` |
| 429         | `API rate limit throttling is preventing success.`         |

## Usage

This example shows how to delete a seed list by specifying its ID.

```
DELETE /messaging/v1/email/seed-lists/{id}
```

The API responds with a success message.

```js
204 No Content
```

## Related Items

- [Seed-List in Rest Reference](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/routes.md#seed-list)
- [Seed-List Management API](https://developer.salesforce.com/docs/marketing/marketing-cloud/references/mc_rest_seedlist/messageSeedListManagement.md)
