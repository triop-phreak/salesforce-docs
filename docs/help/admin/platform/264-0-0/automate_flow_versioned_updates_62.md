---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41644ded6bb9004162cee821faa6548fbc3cf9170c42ca960a70625449d8b0dc
title: Winter ’25 (API Version 62.0)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_versioned_updates_62.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_versioned_updates_62.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63f463ef1c793828d0ca25794e5fe28f0154d198b81422b313d116c0729948b6
description: These updates affect only flows that are configured to run on API version 62.0 and later.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Winter ’25 (API Version 62.0)

These updates affect only flows that are configured to run on API version 62.0 and later.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## Enforce Sharing Rules when Apex Launches a Flow

This versioned update enforces sharing rules when an Apex class that’s declared using the with sharing keyword launches an autolaunched flow that runs in the default context. To enforce sharing, the Apex class must be declared using the with sharing keyword.

Previously, the flow ran in system context without sharing even when an Apex class was declared using the with sharing keyword launched the flow.

With this versioned update, the flow runs more securely in the default context when an Apex class that’s declared using the with sharing keyword launches an autolaunched flow. The flow enforces the sharing rules of the user that runs the Apex class. Previously, when sharing rules weren’t enforced, the flow was able to access all data.

This versioned update restricts data access for autolaunched flows that are run in the default context and launched by an Apex class. The Apex class must be declared using the with sharing keyword. Data access is restricted to the sharing rules of the user that ran the Apex class.

For example, a query can return fewer rows than it did in system context without sharing. An operation can fail because the user doesn’t have the correct permissions.

## Set Screen Action Outputs to Null Correctly

In API version 62.0 and later, this versioned update makes sure that if a flow run by a screen action has an output that isn’t set by using an Assignment element, its outputs are set to null, as expected. Screen components using that output are now updated automatically.

## Set Conditionally Hidden Screen Component Outputs to Null Correctly

In API version 62.0 and later, this versioned update makes sure that if a conditionally hidden screen component has a collection as an output, its outputs are set to null, as expected.