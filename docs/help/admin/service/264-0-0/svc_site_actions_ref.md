---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25795ec22be2eacd73ae780010e4f811466c7029d48e4ae7bda80d72b5b98a82
title: Service Catalog Action Reference (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/svc_site_actions_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.svc_site_actions_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb2df775eb4d602513dfad19c0c7709944568a1d3bab704380ae53ae9c92413c
description: Review the actions associated with Service Catalog.
products:
  - Service Cloud
release: "264"
---
# Service Catalog Action Reference (Beta)

Review the actions associated with Service Catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before reviewing the Service Catalog actions, review the basics of Agent actions. See [How Agent Works](https://help.salesforce.com/s/articleView?language=en_US&id=sf.copilot_how_copilot_works.htm&type=5) and [Standard Actions vs Custom Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions.htm&type=5&language=en_US).

Service Catalog provides you these actions to resolve common contact reasons using the conversational interface and natural language processing of Agent.

- Update Phone Number
- Update Email Address
- Open a Support Case

These actions are custom-built for Service Catalog and each is associated with an item of the same name. In Service Catalog, custom means that these actions aren’t included in the Agent Actions page with the rest of the [Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.copilot_actions_ref.htm&type=5&language=en_US). You must have the associated licensing for Service Catalog and Einstein licensing to access Service Catalog actions. See [Agent in Service Catalog Permissions Assignments](https://help.salesforce.com/s/articleView?id=service.svc_site_copilot_learn.htm&release=264.0.0&type=5 "Learn the feature fundamentals and important permissions information.").

Take a look at the Service Catalog actions references that outline the details of each action.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_important.png)

Important Service Catalog Agent actions are available for setup in the Agent Actions Setup page. Setup and use of Service Catalog actions in your self-service site and digital channels aren't available.

## Agent Action: Update Email Address (Beta)

Creates a Service Catalog request for the Update Email Address catalog item. The item updates the user’s email address associated with their contact record.

### Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UpdateEmailAddress</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Custom</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Catalog Item</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">previousEmailAddress, newEmailAddress</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">svcItemRequestId</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.svc_site_actions_setup_ov.htm&amp;release=264.0.0&amp;type=5" title="Set up and configure Service Catalog actions to resolve customer contact reasons with Agents.">Build Service Catalog Actions (Beta)</a></td></tr></tbody></table>

### Examples of Utterances That Trigger This Action

- “I want to update my email address.”
- “I want to provide an email address.”
- “How can I change my email address?”
- “Where do I update my email address?”

## Agent Action: Update Phone Number (Beta)

Creates a Service Catalog request for the Update Phone Number catalog item. The item updates the user’s phone number associated with their contact record.

### Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">UpdatePhoneNumber</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Custom</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Catalog Item</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Email, NewPhoneNumber</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">svcItemRequestId</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.svc_site_actions_setup_ov.htm&amp;release=264.0.0&amp;type=5" title="Set up and configure Service Catalog actions to resolve customer contact reasons with Agents.">Build Service Catalog Actions (Beta)</a></td></tr></tbody></table>

### Examples of Utterances That Trigger This Action

- “I want to update my phone number.”
- “I want to provide a phone number.”
- “How can I update my email address?”
- “Where do I update my phone number?”

## Agent Action: Get Help (Beta)

Creates a Service Catalog request for the Get Help catalog item. The item is associated with the user's contact record. If a user’s contact record doesn’t exist, a case is created using the user’s email address.

### Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">GetHelp</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Custom</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Service Catalog Item</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Inputs</td><td class="slds-cell-wrap" style="vertical-align:top;">Email_Input, Description_Input</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Outputs</td><td class="slds-cell-wrap" style="vertical-align:top;">svcItemRequestId</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.svc_site_actions_setup_ov.htm&amp;release=264.0.0&amp;type=5" title="Set up and configure Service Catalog actions to resolve customer contact reasons with Agents.">Build Service Catalog Actions (Beta)</a></td></tr></tbody></table>

### Examples of Utterances That Trigger This Action

- “I want to speak with an agent.”
- “I want agent assistance.”
- “I want to create a case.”