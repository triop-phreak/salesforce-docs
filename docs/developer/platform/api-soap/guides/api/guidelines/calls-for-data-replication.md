---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a4f4caba559d5789d17e05c1a8bd2bd176a66458c945c81339cb9c4e9af3297c
title: API Calls for Data Replication
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/calls-for-data-replication.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/calls-for-data-replication.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13db4c5fce6ea61b23836019149fcc77cb605c4ebc3393f75808cd3d730e030f
products:
  - Salesforce Platform
---

# API Calls for Data Replication

The API supports data replication with the following API calls:

| API Call                                                   | Description                                                                                                                     |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| [`getUpdated()` ](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getupdated.md) | Retrieves the list of objects that have been updated (added or changed) during the specified timespan for the specified object. |
| [`getDeleted()` ](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-getdeleted.md) | Retrieves the list of objects that have been deleted during the specified timespan for the specified object.                    |

Client applications can invoke these API calls to determine which objects in your organization’s data have been updated or deleted during a given time period. These API calls return a set of IDs for objects that have been updated (added or changed) or deleted, as well as the timestamp (Coordinated Universal Time (UTC)—not local—timezone) indicating when they were last updated or deleted. It is the responsibility of the client application to process these results and to incorporate the required changes into the local copy of the data.
