---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cea90cefd6fb70895af702f82dcfe684f73487f605ad0035084ecbc4423962f3
title: API Version for Running a Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_runtime_api_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_runtime_api_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c39e92707eea3f141e460d2063f4806ffa483b86538cb6f9daddf70195d280b
description: Some run-time behavior improvements are delivered as versioned updates, so that you can control when each flow adopts those updates. Test and upgrade your flows one by one and at your own pace. You can even opt to never adopt versioned updates for one or all your flows.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# API Version for Running a Flow

Some run-time behavior improvements are delivered as versioned updates, so that you can control when each flow adopts those updates. Test and upgrade your flows one by one and at your own pace. You can even opt to never adopt versioned updates for one or all your flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

By default, when you create a flow, it’s configured to run in the latest API version. That API version doesn’t change as future Salesforce releases roll out. But you can change the API version for running each flow. Starting in Winter ’24, flows created with API version 49.0 and earlier display an API version of 0 on the Flows list view in Setup. To display the correct API version number, create another version of the flow, and set the API version for running the flow to 49.0 or later.

Before you select a new API version, review all run-time improvements that were delivered between the currently selected API version and the new API version. You can find all flow and process run-time improvements for an API version in the Salesforce Release Notes. The API version for running a flow is specified in the flow version properties.

Sometimes, a release update is also available as a versioned update. Such a versioned update lets you adopt the changes for individual flows or processes before the release update is enforced. After the release update is adopted or enforced, all flows and processes in your org get the updated behavior regardless of their run-time API versions.

#### See Also

- [Flow Version Properties](https://help.salesforce.com/s/articleView?id=platform.flow_ref_properties.htm&release=264.0.0&type=5 "A flow version’s properties consist of its label, description, interview label, and type. These properties drive the field values that appear on the flow’s detail page.")