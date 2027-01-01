---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 17b90e760706ba832bc304febedb7d52b73fb2f0573d211346aa41fdd1e2c2c2
title: ConnectApi.TrackedChangeBundleCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_tracked_change_bundle_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_tracked_change_bundle_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5b1dee2962cd3d04bbb37aa962119daeb9056c2d93ad88f1c79e769484be981
description: If a feed element has this capability, it has a group of other feed elements aggregated into one feed element called a bundle. This type of bundle aggregates feed tracked changes.
---
# ConnectApi.TrackedChangeBundleCapability

If a feed element has this capability, it has a group of other feed elements aggregated into one feed element called a _bundle_. This type of bundle aggregates feed tracked changes.

Subclass of [ConnectApi.BundleCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_bundle_capability.htm "If a feed element has this capability, it has a container of feed elements called a bundle.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| changes | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.​TrackedChangeItem](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_TrackedChangeItem.htm "Tracked change item.")\> | Collection of feed tracked changes. | 31.0 |