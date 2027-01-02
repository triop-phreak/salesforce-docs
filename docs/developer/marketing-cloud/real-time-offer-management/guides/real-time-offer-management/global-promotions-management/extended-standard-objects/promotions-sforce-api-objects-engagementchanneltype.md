---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bdbe32df018efead42ecb1fd584b7a25f0d7a46d153ba958f4af8f7a7dc4eb61
title: Global Promotion Management Fields on EngagementChannelType
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/real-time-offer-management/guides/real-time-offer-management/global-promotions-management/extended-standard-objects/promotions-sforce-api-objects-engagementchanneltype.md
canonical_url: https://developer.salesforce.com/docs/marketing/real-time-offer-management/guide/promotions-sforce-api-objects-engagementchanneltype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3894782f49c9ee1f06d6f2ddda976f48b5c0b20979534511c5bf629079c4605d
products:
  - Marketing
---

# Global Promotion Management Fields on EngagementChannelType

Standard fields extend the EngagementChannelType object to represent information about promotion eligibility criteria. The Global Promotion Management fields on EngagementChannelType are available in API version 60.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `search()`, `undelete()`, `update()`, `upsert()`

## Fields

### Delivery

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
-   **Description**: The type of channel that’s eligible for a promotion. This field is only available in orgs where Global Promotions Management is enabled.
-   **Possible values**:

    -   `Online`
    -   `Social`

