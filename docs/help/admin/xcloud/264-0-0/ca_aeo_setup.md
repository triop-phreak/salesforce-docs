---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7445dff620a93df97f43429e3de37e734b9cd44f7a5561e720d8ac80ef36ed4f
title: Actionable Event Orchestration Setup for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7102b544b280ac67bd177489c87b5d6bfdd7df3f8cb56d458916eca228213777
description: Act on telematics data from assets by designing orchestration processes that perform a set of actions for different events, such as route deviation, temperature monitoring, battery status, and sensor issues. Create actionable event types and subtypes to categorize events. Set up an actionable event orchestration to define the type of actions to be performed for events with a specific type and subtype. Design execution procedures to specify the set of actions for an actionable event orchestration. Use a context definition with an actionable event orchestration to define the event data that can be used in the execution procedure.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Actionable Event Orchestration Setup for Connected Assets

Act on telematics data from assets by designing orchestration processes that perform a set of actions for different events, such as route deviation, temperature monitoring, battery status, and sensor issues. Create actionable event types and subtypes to categorize events. Set up an actionable event orchestration to define the type of actions to be performed for events with a specific type and subtype. Design execution procedures to specify the set of actions for an actionable event orchestration. Use a context definition with an actionable event orchestration to define the event data that can be used in the execution procedure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

- **[Create Actionable Event Types and Subtypes for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_type_subtype.htm&release=264.0.0&type=5)**  
    To categorize internal and external events for assets, define types and subtypes. Based on an event's type and subtype, an orchestration process is triggered to perform a particular set of actions. For example, Technical Faults can be an event type with multiple subtypes such as Sensor Failure, Battery Issue, or Inadequate Input Power.
- **[Create an Actionable Event Orchestration for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_create_orchestration.htm&release=264.0.0&type=5)**  
    An actionable event orchestration outlines the actions to be taken for events of a specific type and subtype. For example, some actionable event orchestrations are triggered for events of the Asset Health type and the Low Battery Level subtype. Create an actionable event orchestration for a specific event type and subtype, and specify the execution procedure to be launched to perform operations for an event. Specify a context definition and mapping to define the event data that can be used in the execution procedure.
- **[Create an Execution Procedure for Actionable Events for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_execution_procedure.htm&release=264.0.0&type=5)**  
    An execution procedure outlines the set of actions to be performed for an asset event. For example, an execution procedure for an Overheating Asset event can create a Case record, an Asset Milestone of type Critical Recall, and a record alert of the type Error. Use expression sets or flows as execution procedures. Using the standard and custom elements in the expression set builder, users create a series of filters, calculation conditions, aggregation conditions, and eligibility parameters to define the type of action for a specific event. Using the elements in a Flow Builder and custom Apex actions, users can create complex business rules to trigger actions.