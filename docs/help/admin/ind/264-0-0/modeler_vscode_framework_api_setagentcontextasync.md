---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 87ef5a929dff36562896ab820b76b3dd8010026ff43f6c41ac775127c5ca5cf4
title: Set Agent Context
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_framework_api_setagentcontextasync.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_framework_api_setagentcontextasync.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eee5ac8c5fe39182aa2b288b41f034d8b53d8e946ce620c23c430e66fd18d975
description: Updates the context of an active Agentforce session dynamically as users move between screens, ‌such as, from an Account detail page to Visits or Orders.
products:
  - Consumer Goods
release: "264"
---
# Set Agent Context

Updates the context of an active Agentforce session dynamically as users move between screens, ‌such as, from an Account detail page to Visits or Orders.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

## Parameters

payload: A JSON parameter containing the new context data.

## Returns

It returns a success result if the context is successfully updated, or a failure result containing specific error codes.

## Usage Considerations

To use this API, update UI and Process contracts to pass the accurate context during navigation. Make sure these guidelines are met:

Sample GET requests:

- You must launch the Agentforce sidebar at least once before calling `setAgentContextAsync` to initialize the client.
- If you call `setAgentContextAsync` before you initialize the agent, the API returns a `NoAgentforceSessionClient` error and the context does not update. If you launch the agent after this, it will use the previous or default context from the launch command.
- After initialization, use `setAgentContextAsync` to update the context. This works even when the sidebar window is collapsed.

Error Handling

When the asynchronous operation fails, it returns one of these error codes:

| Error Code | Description |
| --- | --- |
| `InvalidContextJSON` | The payload passed to the function is invalid or cannot be parsed into a correct page context object. |
| `AgentforceSidebarNotEnabled` | This function was called on a phone, which is not supported, or when the sidebar feature is turned off. |
| `NoAgentforceSessionClient` | This function is called before Agentforce is launched for the first time. |
| `AgentforceAdditionalContextError` | The additional context or variables passed in the payload failed to be set because the SDK returned the error. |