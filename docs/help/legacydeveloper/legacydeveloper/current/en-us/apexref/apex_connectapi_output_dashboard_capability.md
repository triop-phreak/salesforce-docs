---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1c6d5857aaea78bca03c471f4898efbaf0797c2a8d55db8d83cba5810db6df5a
title: ConnectApi.DashboardComponentSnapshotCapability
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_dashboard_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 408312db000325ae8ab91746366446b5a2b1776f6116a2bcc2d4a3200e6dd678
description: If a feed element has this capability, it has a dashboard component snapshot. A snapshot is a static image of a dashboard component at a specific point in time.
---
# ConnectApi.DashboardComponentSnapshotCapability

If a feed element has this capability, it has a dashboard component snapshot. A snapshot is a static image of a dashboard component at a specific point in time.

Subclass of [ConnectApi.FeedElementCapability](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capability.htm "A feed element capability, which defines the characteristics of a feed element.").

| Property Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| dashboardComponent​Snapshot | [ConnectApi.DashboardComponentSnapshot](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_dashboard_component_snapshot.htm#apex_connectapi_output_dashboard_component_snapshot "Represents both dashboard component snapshots and alerts you receive when a dashboard component value crosses a threshold.") | The dashboard component snapshot. | 32.0 |

#### See Also

- [ConnectApi.FeedElementCapabilities](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_feed_element_capabilities.htm "A container for all capabilities that can be included with a feed element.")