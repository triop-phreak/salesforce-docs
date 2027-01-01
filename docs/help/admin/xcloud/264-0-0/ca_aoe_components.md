---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01e39de6a63986092856fb2615db5bde8afb147302b00ada41c75a2d784e47d7
title: Key Components of Actionable Event Orchestration for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aoe_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aoe_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 827cda0ba5649845a17ab07ad572208e35479e9a6ed61722fb7524d07d147a2e
description: Set up a touchless process that identifies key events based on information shared from an asset, applies qualification and eligibility conditions on the event data, and performs actions in Salesforce, such as creating records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Key Components of Actionable Event Orchestration for Connected Assets

Set up a touchless process that identifies key events based on information shared from an asset, applies qualification and eligibility conditions on the event data, and performs actions in Salesforce, such as creating records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

- **[Actionable Telematics Event Business API and Platform Events](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_apis_and_platform_events.htm&release=264.0.0&type=5)**  
    Different methods are available to bring asset events into Salesforce and execute actions on the event. Use the Actionable Orchestration Source Event platform event to publish events or use the Orchestration Inbound Events business API to trigger events. The platform event and the business API can be easily integrated with any external system, such as telematics provider systems.
- **[Context Definitions for Actionable Event Orchestrations for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_context_definition.htm&release=264.0.0&type=5)**  
    When an event is triggered in an asset, the event details are sent to Actionable Event Management via the Inbound Event API or the Actionable Orchestration Source Event platform event. The event's request payload contains the event's details. Create a context definition to represent the structure of an event's request payload. Then, use the context definition to supply the required event data to the execution procedure that perform the actions for the event. The nodes and attributes of the context definition must match the event attributes in the API payload. For example, if the request payload contains parameters for asset identifier, output power, health score, and activation status for a sensor error event, create a context definition with nodes that map to these parameters.
- **[Filter and Match Actionable Event Orchestrations Decision Table for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_decision_table.htm&release=264.0.0&type=5)**  
    The Filter and Match Actionable Event Orchestrations decision table matches an event that’s sent to Salesforce from an external system to the corresponding Actionable Event Orchestration record. Each event sent to Salesforce has a type and can also have a subtype and a category. Based on the type, subtype, and category of an event, the decision table provides a context definition, a context mapping, and an execution procedure for the event. For example, if an actionable event orchestration is defined for an Environmental Condition type and High Ambient Temperature subtype, the decision table automatically matches each event of that type and subtype to the corresponding execution procedure.