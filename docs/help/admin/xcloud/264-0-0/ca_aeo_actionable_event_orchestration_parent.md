---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 75a2c2bb5d8684c4c3d5ad780d875fa8f6f6db90e32b12c8c0f8adbd06a1e67e
title: Actionable Telematics Framework for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_actionable_event_orchestration_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_actionable_event_orchestration_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e11703bfd38a1809bb581240c03fadf514823b6edff2c6b42f5e2caa4d0bf7ed
description: The actionable event orchestration framework empowers companies to build sophisticated orchestrations for processing event data generated from assets and take actions in Salesforce. Design orchestration processes that respond to key asset events, such as sensor faults, high ambient temperatures, and battery failures, by setting rules and conditions. After the asset sends the event data, the framework determines the orchestration process to execute. Use these orchestrations to create and update records, including work orders, asset milestones, cases, milestones, and record alerts. Service teams monitor these records in real time and take the required actions, such as offering assistance to customers and performing on-site services.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Actionable Telematics Framework for Connected Assets

The actionable event orchestration framework empowers companies to build sophisticated orchestrations for processing event data generated from assets and take actions in Salesforce. Design orchestration processes that respond to key asset events, such as sensor faults, high ambient temperatures, and battery failures, by setting rules and conditions. After the asset sends the event data, the framework determines the orchestration process to execute. Use these orchestrations to create and update records, including work orders, asset milestones, cases, milestones, and record alerts. Service teams monitor these records in real time and take the required actions, such as offering assistance to customers and performing on-site services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Connected Assets features.">View edition availability</a>.</td></tr></tbody></table>

External systems store extensive telemetry, operational, performance, service, geospatial, and other forms of data for assets. This data is generated from asset sensors and Internet of Things (IoT) systems, and made available to downstream systems such as Salesforce. Use the actionable event orchestration framework to process a subset of the event data in Salesforce. The framework uses expression sets or flows to take actions such as creating cases, work orders, and record alerts, or to trigger more complex business workflows.

Get event data into Salesforce by publishing platform events or by using an API. Define the types of the events that you receive. Build orchestrations that execute based on the types of the events.

- **[Actionable Event Orchestration Setup Workflow for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_workflow.htm&release=264.0.0&type=5)**  
    Enable connected services and related features for assets in Salesforce, and assign the required permissions to users. Work with your integrations team to connect your telematics provider with Salesforce via MuleSoft or any other service of your choice. Get access to usage-based entitlements for each connected asset. Set up actionable event orchestration. Set up eligibility rules for service processes to control which users can perform an action.
- **[Key Components of Actionable Event Orchestration for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aoe_components.htm&release=264.0.0&type=5)**  
    Set up a touchless process that identifies key events based on information shared from an asset, applies qualification and eligibility conditions on the event data, and performs actions in Salesforce, such as creating records.
- **[Actionable Event Orchestration Setup for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_setup.htm&release=264.0.0&type=5)**  
    Act on telematics data from assets by designing orchestration processes that perform a set of actions for different events, such as route deviation, temperature monitoring, battery status, and sensor issues. Create actionable event types and subtypes to categorize events. Set up an actionable event orchestration to define the type of actions to be performed for events with a specific type and subtype. Design execution procedures to specify the set of actions for an actionable event orchestration. Use a context definition with an actionable event orchestration to define the event data that can be used in the execution procedure.
- **[Set Up Flow-Based Orchestrations for Connected Assets](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_design_templates_setup.htm&release=264.0.0&type=5)**  
    Effortlessly save orchestration records as templates and directly apply expression set templates or flow templates as execution procedures for actionable event orchestrations. Additionally, templates come with related configurations—such as context definitions and flows—enabling seamless automation of key business processes such as asset registration and service appointment scheduling.