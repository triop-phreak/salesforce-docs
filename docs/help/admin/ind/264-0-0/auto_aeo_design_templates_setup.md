---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 04722ecb3d8eaeb413fb681d61a868748196f83524f1a4674717a7953cc063da
title: Vehicle Telematics Orchestration Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_aeo_design_templates_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templates_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c86f159b9c003ce840733c6ac77b658a6e945aca3364026886d1a2d43b6134f
description: Make the most of actionable event orchestration templates that allow users to quickly design vehicle telematics orchestrations or extend the templates for similar use cases. Users can effortlessly save orchestration records as templates and directly apply expression set templates or flow templates as execution procedures. Additionally, templates come with related configurations—such as context definitions and flows—enabling seamless automation of key business processes such as asset registration and service appointment scheduling.
products:
  - Automotive
release: "264"
---
# Vehicle Telematics Orchestration Templates

Make the most of actionable event orchestration templates that allow users to quickly design vehicle telematics orchestrations or extend the templates for similar use cases. Users can effortlessly save orchestration records as templates and directly apply expression set templates or flow templates as execution procedures. Additionally, templates come with related configurations—such as context definitions and flows—enabling seamless automation of key business processes such as asset registration and service appointment scheduling.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Make sure you have the following features enabled to use the orchestration template records and their related configurations.

- Automotive
- Automotive Scheduler
- Vehicle Connected Services
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note To use the template for connected assets, enable Asset Connected Services.
- Actionable Event Orchestration
- Event Orchestration Decision Table
- Context Definitions

Make sure the Connected Services Active check box is selected for the vehicle records for which you process the events and use the orchestration.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note If you are using an org that was provisioned before Spring '25, add the Context Definition Name, Context Mapping Name, and Execution Procedure Name fields to the Actionable Event Orchestration record page layout. Remove the Context Definition, Context Mapping, and Execution Procedure fields from the page layout because these fields don't support file-based records.

- **[Set Up the Create Records For Asset Registration Event Orchestration](https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templatesset_up_the_create_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5)**  
    When a connected vehicle is onboarded to Salesforce, businesses can automatically create key records—including web and phone service entitlements, milestones, and warranties for the vehicle and its child assets. The Create Records for Asset Registration template streamlines first-time registration by leveraging predefined configurations like context definitions, mappings, and flow templates. When a telematics event, such as a customer using a vehicle for the first time, occurs, the system captures input attributes and instantly generates essential records without requiring users to build complex business logic from scratch.
- **[Set Up the Update Records For Asset Registration Event Orchestration](https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templatesset_up_the_update_records_for_asset_registration_event_orchestration.htm&release=264.0.0&type=5)**  
    As vehicles continue to generate telematics data, businesses can automatically update existing records using the Update Records for Asset Registration orchestration template. The template’s related configurations—including context definitions, mappings, flow templates, and event types—ensure that when a relevant event occurs, input attributes are passed to the application, triggering seamless record updates. Modifications such as warranty upgrades, support entitlement changes, and milestone status updates based on real-time external data are automatically applied. This eliminates the need for manual intervention and custom development.
- **[Set Up the Schedule Service Appointments for Actionable Events Orchestration](https://help.salesforce.com/s/articleView?id=ind.auto_aeo_design_templatesset_up_the_schedule_service_appointments_for_actionable_events_orchestration.htm&release=264.0.0&type=5)**  
    Set up an orchestration process that automatically schedules a service appointment based on an event, such as engine malfunction, vehicle fault, or transmission issues. Configure the flow, context definition, and actionable event orchestration related to this process or customize and extend the process. The prebuilt orchestration process searches for all service territories within 20 miles of a vehicle's current latitude and longitude coordinates, matches the fault type with the type of service required, and finds the list of time slots and technicians available for an appointment.