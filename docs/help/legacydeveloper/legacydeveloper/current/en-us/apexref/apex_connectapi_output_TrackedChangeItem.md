---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 06d2dc750cf0c032b6625aae8e558cff6215c85752d9a8db1fd7503c3c482782
title: ConnectApi.​TrackedChangeItem
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_TrackedChangeItem.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_TrackedChangeItem.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: cb3009f53d1ccd2ebd552352c56a45e5015b19e7f4190c8e4a5462a0801c9a7e
description: Tracked change item.
---
# ConnectApi.​TrackedChangeItem

Tracked change item.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| fieldName | String | The name of the field that was updated. | 28.0 |
| newValue | String | The new value of the field or null if the field length is long. | 28.0 |
| oldValue | String | The old value of the field or null if the field length is long. | 28.0 |

#### See Also

- [ConnectApi.TrackedChangesCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tracked_changes_capability.htm "If a feed element has this capability, it contains all changes to a record for a single tracked change event.")
- [ConnectApi.TrackedChangeBundleCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tracked_change_bundle_capability.htm "If a feed element has this capability, it has a group of other feed elements aggregated into one feed element called a bundle. This type of bundle aggregates feed tracked changes.")