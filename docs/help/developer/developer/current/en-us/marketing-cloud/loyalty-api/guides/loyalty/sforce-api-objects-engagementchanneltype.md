---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 82c9a7ff6144a1c6f0f8123f296a0073f4fbf30190de5a07b696cffad5025ae4
title: Loyalty Management Fields on EngagementChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/sforce-api-objects-engagementchanneltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/sforce-api-objects-engagementchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb26b2bfcf27497af6a0df1eeb50890454659b56e1b94ea3aa7b481e94299d05
products:
  - Loyalty Management
---

# Loyalty Management Fields on EngagementChannelType

Standard fields extend the EngagementChannelType object for use in Loyalty Management to represent to information promotion eligibility criteria. The Loyalty Management Fields on EngagementChannelType are available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Delivery

**Type:** picklist

**Properties:** Create, Filter, Group, Nillable, Restricted picklist, Sort, Update

**Description:** The type of channel that’s eligible for a promotion. This field is only available in orgs where Global Promotions Management is enabled.

Possible values are:

-   `Online`
-   `Social`

