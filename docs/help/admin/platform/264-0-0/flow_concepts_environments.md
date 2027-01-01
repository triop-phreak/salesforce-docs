---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 68c6d010a5234722717fe7290128ffa64134716e933b2df1dc67ca1765600c7b
title: Flow Environments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_concepts_environments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_concepts_environments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee219adff026b3eb125ddad26449c7fc84a31118bbb6c6ab1d5b00d1dd3ab708
description: A flow environment specifies where a flow can run. For example, if a flow is associated with the Slack flow environment, you can enable users to launch the flow from Slack.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Flow Environments

A flow environment specifies where a flow can run. For example, if a flow is associated with the Slack flow environment, you can enable users to launch the flow from Slack.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

Flows can have these environments.

## Default

The flow can run from a Visualforce component, Lightning page, flow action, or custom Aura component.

## Offline

The flow can run only offline.

## Slack

The flow can run in Slack and the default environment. You specify the Slack flow environment when you save the flow. Then, you use the Slack Send Message to Launch Flow action in a different flow to enable users to run the flow from Slack.

You can determine the current environment of a flow from the Flows page of Setup and from the detailed view of a flow. For example:

![Flows page in Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_concepts_environments.png)

![Flow details page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_concepts_environments_details.png)

#### See Also

- [Use Flows with Slack](https://help.salesforce.com/s/articleView?id=platform.flow_build_use_flows_with_slack.htm&release=264.0.0&type=5 "Build a screen flow that’s designed to run in a Slack conversation or direct message group. Use another flow, a Slack shortcut, a slash command, or a button in a Slack view to run a flow from Slack.")