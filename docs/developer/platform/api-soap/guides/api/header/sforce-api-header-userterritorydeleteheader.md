---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 63b497a3bf2265f4ddc7c27903e4cf299367e1050ea8fe50065f7c96f693619e
title: UserTerritoryDeleteHeader
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/header/sforce-api-header-userterritorydeleteheader.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-header-userterritorydeleteheader.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2a2305437a6f56aae24a8e09cd8dafd6f39303bdfa54564ce3314e1d5a79890
products:
  - Salesforce Platform
---

# UserTerritoryDeleteHeader

Specify a user to whom open opportunities are assigned when the current owner is removed from a territory. If this header is not used or the value of its element is null, the opportunities are transferred to the forecast manager in the territory above, if one exists. If one does not exist, the user being removed from the territory keeps the opportunities.

## API Calls

[`delete()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-delete.md)

## Fields

### `transferToUserId`

**Type:** ID

**Description:** The ID of the user to whom open opportunities in that user's territory will be assigned when an opportunity's owner (user) is removed from a territory.
