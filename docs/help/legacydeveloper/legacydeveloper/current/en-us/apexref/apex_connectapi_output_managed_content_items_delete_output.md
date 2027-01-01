---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 85fb7adf21fcdaec712396e4c0aacf40a679aa99ab25913663f34431fc8325fc
title: ConnectApi.ManagedContentItemsDeleteOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_content_items_delete_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_items_delete_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f842493485e7957d7a8628ce44d82273cb1867e0634046c27c3da3b3d731ad7
description: Result of submitting an asynchronous managed content items delete job.
---
# ConnectApi.ManagedContentItemsDeleteOutput

Result of submitting an asynchronous managed content items delete job.

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| managedContentJobSummary | [ConnectApi.ManagedContentJobSummary](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_content_job_summary.htm "Summary of an asynchronous managed content job.") | Summary of the asynchronous delete job. | 68.0 |

#### See Also

- [deleteContents(contentSpaceId, ManagedContentItemsDeleteInputParam)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ManagedContent_static_methods.htm#apex_ConnectAPI_ManagedContent_deleteContents_1 "Asynchronously bulk delete managed content folders and items for a managed content space.")