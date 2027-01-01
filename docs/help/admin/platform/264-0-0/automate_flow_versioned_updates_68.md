---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dda63d15769800c0f22f459b391d45cb34d24dc7165ac8165d057a0d09eee374
title: Winter '27 (API Version 68.0)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_versioned_updates_68.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_versioned_updates_68.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe92288302433f625b46f2a14880ed494251a3cb0f110f49e0048dd7f0bab137
description: These updates affect only flows that are configured to run on API version 68.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Winter '27 (API Version 68.0)

These updates affect only flows that are configured to run on API version 68.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Enforce User Permissions No Matter How a Flow Runs

A new run context option in Flow Builder guarantees that your flow always runs with the running user's access level, regardless of what runs it. The User Context–Enforces User Permissions option is available for screen flows and autolaunched flows.

Previously, flows configured to run in user context inherited elevated system-level permissions from their caller, whether another flow, Apex, or another automation. When a caller running in system context runs a flow configured for user context, the flow configured for user context inherits the caller's elevated permissions and also runs in system context.

With the User Context–Enforces User Permissions option, a flow configured with this option always runs with user-level access, giving you predictable security boundaries and full control over your flow's access level.