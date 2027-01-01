---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 874ed8694c8b898453e6c0373263a18ecf5d8b27f151a0bec6283836bbd61109
title: Get or Process Data Within a Screen Element with Screen Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_screen_flow_screen_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_screen_flow_screen_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42210757f3483b009f5c0dff70d7396b3f4ec8cd9cbcaad1c00953c2d8187894
description: Screen actions make your screen elements dynamic by using an autolaunched flow to retrieve or process data. Screen actions reduce the need for you to add elements between screens and reduce the need for users to switch between screens to observe data updates. Because users click though fewer screens, they can finish a screen flow faster. Also, users benefit from screens that react to their interactions, increasing their engagement.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Get or Process Data Within a Screen Element with Screen Actions

Screen actions make your screen elements dynamic by using an autolaunched flow to retrieve or process data. Screen actions reduce the need for you to add elements between screens and reduce the need for users to switch between screens to observe data updates. Because users click though fewer screens, they can finish a screen flow faster. Also, users benefit from screens that react to their interactions, increasing their engagement.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

## How Screen Actions Work

Screen actions can be triggered by a user clicking a button on a screen element or automatically when certain events happen on the screen.

Automatically triggered screen actions run after these screen events.

- The screen action’s inputs that reference components on the same screen change values.
- The screen loads for the first time.
- The screen is revisited after a user goes back to the previous screen and forward again to the screen.

When the screen action runs, it triggers the associated autolaunched flow and sends relevant input data to it. The inputs sent to the autolaunched flow provide the necessary context for the data being retrieved or processed. The input variables in the autolaunched flow are populated by those inputs sent by the screen action.

After the autolaunched flow completes its job, the values in the autolaunched flow’s output variables are sent back to the screen flow and stored in the screen action’s results. Those values can then be used to update screen components on the same screen where the screen action was triggered.

- **[Create the Autolaunched Flow and Set Up the Action](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_screen_action_create_autolaunched_flow.htm&release=264.0.0&type=5)**  
    Create and activate the autolaunched flow that you want to be triggered by a screen action. You want to create the autolaunched flow before configuring the screen action because you select the active autolaunched flow when you set up the screen action.
- **[Email Contacts that a User Selects on a Screen Example](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_screen_action.htm&release=264.0.0&type=5)**  
    This example uses an automatically triggered screen action to let users select an account and instantly view or select related contacts—all within a single screen. Then, it sends the selected contacts an email.