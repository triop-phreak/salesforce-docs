---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bcba7a18e8879af6ff86e257adef02560f4b195fdabebc92cd916e79c2c61740
title: Archived Activities
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/sforce-api-guidelines-archive.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-guidelines-archive.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 276b5169fdfcae280c918f3ceb63962aef54b99f8cc2f5006894048ace277250
products:
  - Salesforce Platform
---

# Archived Activities

Salesforce archives activities (tasks and events) that are over a year old.

You can use [`queryAll()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-queryall.md) to query on all [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) and [Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm) records, archived or not. You can also filter on the `isArchived` field to find only the archived objects. You cannot use [`query()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-query.md) as it automatically filters out all records where `isArchived` is set to `true`. You can update or delete archived records, though you cannot update the `isArchived` field. If you use the API to insert activities that meet the criteria listed below, the activities will be archived during the next run of the archival background process.

Older [Events](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm) and [Tasks](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) are archived according to the criteria listed below. In the Salesforce user interface, users can view archived activities in several locations.

- Click **View All** in the Activity History related list to open the Activity History tab. In the Activity History tab, you can sort entries and open, edit, or delete activities.
- Click **View All** in the activity timeline to open the All Activity History list. Up to 2,000 records appear, including archived records. The All Activity History list is ideal for printing.

In the API, archived activities can only be queried via [`queryAll()`](https://developer.salesforce.com/docs/platform/api/calls/sforce-api-calls-queryall.md).

Activity archive criteria:

- Events with an [`ActivityDateTime`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm#i1450287) or [`ActivityDate`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm#i1450257) value greater than or equal to 365 days old
- Tasks with an [`IsClosed`](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm#i1467379) value of `true` and an `ActivityDate` value greater than or equal to 365 days old
- [Tasks](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) with an `IsClosed` value of `true`, a blank `ActivityDate` field, and a create date greater than or equal to 365 days ago

  For more information, see View Archived Activities in Salesforce Help.
