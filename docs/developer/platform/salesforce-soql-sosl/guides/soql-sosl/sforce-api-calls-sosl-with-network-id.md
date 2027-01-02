---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0a301dc95adb1aff9c7cf0e4e5fe8c4af100e9f34b7e9ccf14aa58256f0d39be
title: WITH NETWORK NetworkIdSpec
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/salesforce-soql-sosl/guides/soql-sosl/sforce-api-calls-sosl-with-network-id.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-sosl-with-network-id.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 559301bab010dd684157ff95294d8004d9aa1547bd967d1d67fc090e98ff0f43
products:
  - Salesforce Platform
---

# WITH NETWORK NetworkIdSpec

You can search for Experience Cloud site users and feeds by using the `WITH NETWORK` optional clause on a SOSL query. When you’re filtering search results by Experience Cloud site, each site is represented by a `NetworkId`.

You can use the following syntax.

- `WITH NETWORK IN (’NetworkId1', ’NetworkId2', ...)` supports filtering by one or more Experience Cloud sites.
- `WITH NETWORK = ’NetworkId'` supports filtering by a single Experience Cloud site only.

For objects other than users and feeds, search results include matches across all Experience Cloud sites and internal company data, even if you use network filtering in your query.

- You can run searches against multiple objects in the same Experience Cloud site.
- You can’t run scoped and unscoped searches in the same query. For example, you can’t search users from an Experience Cloud site along with accounts from the entire org.

To filter search results for _groups_ or _topics_ by Experience Cloud site, use the `WHERE` clause with a NetworkId value. If you want to search for an internal org, use an all zero value for NetworkId.

## Example WITH NETWORK NetworkIdSpec Clauses

To search multiple Experience Cloud sites for users and feed items containing the string “test” and to sort feed items from the newest to the oldest:

```soql
FIND {test} RETURNING User (id),
                      FeedItem (id, ParentId WHERE CreatedDate =
                                THIS_YEAR Order by CreatedDate DESC)
            WITH NETWORK IN ('NetworkId1', 'NetworkId2', 'NetworkId3')
```

To search the NetworkId for users and feed items containing the string “test” and to sort feed items from the newest to the oldest:

```soql
FIND {test} RETURNING User (id),
                      FeedItem (id, ParentId WHERE CreatedDate =
                                THIS_YEAR Order by CreatedDate DESC)
            WITH NETWORK = 'NetworkId'
```

To search in an internal org for users and feed items containing the string “test” and to sort feed items from newest to oldest:

```soql
FIND {test} RETURNING User (id),
                      FeedItem (id, ParentId WHERE CreatedDate =
                                THIS_YEAR Order by CreatedDate DESC)
            WITH NETWORK = '00000000000000'
```
