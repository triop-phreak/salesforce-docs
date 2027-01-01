---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42ff51d9890a694119e9fa125b7f8b8c6a06209277ee6dacdd45c4e3e836690d
title: Set Up Flow-Based Orchestrations for Connected Assets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ca_aeo_design_templates_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_design_templates_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4733d13d0ad3045a77106ce51efe0a0d28bf8c0365d71f5a300fe839e11a94
description: Effortlessly save orchestration records as templates and directly apply expression set templates or flow templates as execution procedures for actionable event orchestrations. Additionally, templates come with related configurations—such as context definitions and flows—enabling seamless automation of key business processes such as asset registration and service appointment scheduling.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Set Up Flow-Based Orchestrations for Connected Assets

Effortlessly save orchestration records as templates and directly apply expression set templates or flow templates as execution procedures for actionable event orchestrations. Additionally, templates come with related configurations—such as context definitions and flows—enabling seamless automation of key business processes such as asset registration and service appointment scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.ca_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Make sure you have the following features enabled to use the orchestration template records and their related configurations.

- Setup> Feature Settings> Automotive
- Setup> Feature Settings> Automotive Settings> Automotive Scheduler
- Setup> Feature Settings> Context Service> Context Service Settings> Context Definitions
- Setup> Feature Settings> Connected Services> Connected Asset Services
- Setup> Feature Settings> Connected Services> Connected Vehicle Services
- Setup> Feature Settings> Actionable Event Orchestration Settings> Actionable Event Orchestration
- [Enable Field Service](https://help.salesforce.com/s/articleView?id=service.fs_enable.htm&type=5&language=en_US)

Assign these permission set licenses to your users.

- Actionable Event Orchestration Designer
- Actionable Event Orchestration Runtime
- Asset Connected Services
- Automotive Foundation User
- Automotive Scheduler
- Context Service Admin
- Context Service Runtime

- **[Invoke the Flows for Actionable Event Orchestration](https://help.salesforce.com/s/articleView?id=xcloud.ca_invoke_orches_flows_aeo.htm&release=264.0.0&type=5)**  
    Send Events to the actionable event orchestration by invoking the flows for connected assets.
- **[Schedule Service Appointments for Actionable Events Orchestration](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_schedule_service_appointments_for_actionable_events_orchestration.htm&release=264.0.0&type=5)**  
    The Schedule Service Appointments for Actionable Events flow automates the scheduling of Service Appointments when an Actionable Event, such as a diagnostic fault or a maintenance alert, is triggered by a connected asset. This flow uses the FaultEventScheduleAppointmentDetails\_\_stdctx context definition to extract the event data, the asset identifier, and the event's geographic location, before locating the nearest service territories based on the geographic proximity. It then invokes an orchestration action to book the service appointment.
- **[Update Records For Asset Registration Event](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_update_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5)**  
    The Update Records for Asset Registration Event flow automatically processes incoming Asset Registration Events in your org. Use the flow to automatically update fields of Asset Milestone, Entitlement and Asset Warranty records based on the information passed through the AssetRegistrationUpdateRecordDetails\_\_stdctx context definition. This flow identifies the relevant Asset record through the matching Asset ID or Serial Number and uses the associated context data to update associated records.
- **[Create Records For Asset Registration Event](https://help.salesforce.com/s/articleView?id=xcloud.ca_aeo_set_up_the_create_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5)**  
    The Create Records for Asset Registration Event flow automates the post-registration lifecycle of an asset. This flow retrieves data from the AssetRegistrationCreateRecordDetails\_\_stdctx context definition and its related mapping to identify the registered asset. It uses three subflows in sequence to create Entitlement, Asset Milestone, and Asset Warranty records associated with that asset. The flow then generates a formatted summary and sends an email to the designated recipient with the results.