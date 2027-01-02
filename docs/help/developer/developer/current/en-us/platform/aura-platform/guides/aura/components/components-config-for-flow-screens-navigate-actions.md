---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2c46e97f7db38ef707c95e3464b521d14785b9d571c25535ea9951fcedbdcb93
title: Flow Navigation Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/aura-platform/guides/aura/components/components-config-for-flow-screens-navigate-actions.md
canonical_url: https://developer.salesforce.com/docs/platform/aura-platform/guide/components-config-for-flow-screens-navigate-actions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53b4279ca84c63f23c5382d3bc4d2eded1442b59fd56037e0bc9af17927bc81c
products:
  - Salesforce Platform
---

# Flow Navigation Actions

The `availableActions` attribute lists the valid navigation actions for that screen.

A screen’s available actions are determined by:

-   Where in the flow the screen is. For example, Previous isn't supported on the first screen in a flow, Finish is supported for only the last screen in a flow, and you can never have both Next and Finish.
-   Whether the flow creator opted to hide any of the actions in the screen's Control Navigation settings. For example, if `Pause` is de-selected, the Pause action isn't included in availableActions.

Here are the possible actions, their default button label, and what's required for that action to be valid.

|Action|Button Label|Description|
|------|------------|-----------|
|`NEXT`|Next|Navigates to the next screen|
|`BACK`|Previous|Navigates to the previous screen|
|`PAUSE`|Pause|Saves the interview in its current state to the database, so that the user can resume it later|
|`RESUME`|Resume|Resumes a paused interview|
|`FINISH`|Finish|Finishes the interview. This action is available only before the final screen in the flow.|

**See Also**  


-   [*Component Library*: lightning:availableForFlowScreens Interface](https://developer.salesforce.com/docs/component-library/bundle/lightning:availableForFlowScreens/documentation)

