---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a8075d2236b1a168f3d65f1bfe7d405d73e1f26480743316bb8b47f84e9df64
title: Customize Your Communications Service Console Implementation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_customize_your_communications_cloud_b2c_agent_console_implementation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_customize_your_communications_cloud_b2c_agent_console_implementation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dbfb8744e49c336513e702a6c58083b6039f6f67742f283c0d41f4fb26079044
description: All the service console workflows are available on the Salesforce Platform with default configuration and functionality. Depending on your business requirements, you can customize some workflows to meet your needs.
products:
  - Communications
release: "264"
---
# Customize Your Communications Service Console Implementation

All the service console workflows are available on the Salesforce Platform with default configuration and functionality. Depending on your business requirements, you can customize some workflows to meet your needs.

Use the following information to help you design and implement extensions, modifications, and customizations to the default functionality of Communications Service Console.

- **[Customize the Account and Contact Details for an Account in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_account_details_and_contact_details_in_communications_service_console.htm&release=264.0.0&type=5)**  
    Customize the account and contact details that appear for an account by customizing the relevant FlexCards and their data sources. To view and modify OmniStudio content—including FlexCards and their data sources—from the designers, you must install Salesforce Industries Communications, Media, and Energy (CME).
- **[Customize the Account Overview Section in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_information_in_overview_section_for_an_account_in_communications_service_console.htm&release=264.0.0&type=5)**  
    The Overview section provides an overview of the services associated with an account. By default, this section shows four services. It shows services that were modified most recently. Each service is shown on a separate card.
- **[Customize the Communications Identity Verification Flow](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_communications_identity_verification_flow.htm&release=264.0.0&type=5)**  
    Identity verification guides service agents through the process of verifying a customer's personal information. The flow updates Engagement Interaction, Engagement Attendee, and Engagement Topic records based on the details of the verification, such as who participated in the call and what the call was about.
- **[Set Up and Customize the Communications Timeline](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_and_customize_the_communications_timeline.htm&release=264.0.0&type=5)**  
    A timeline shows data in a base (or primary) object with related objects in such a way that users can make visual sense of it as a sequence of events happening over time. Determine what information appears on the timeline by choosing the base object and the related objects.
- **[Set Up Record Alerts in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_set_up_record_alerts_in_communications_cloud_b2c_agent_console.htm&release=264.0.0&type=5)**  
    Enable your agents to view record alerts on the Account 360 page of the Communications Service Console after they verify the identity of a customer. Agents can track alert notifications that appear in records. They can dismiss record alerts, or snooze them for 24 hours. Record alerts help agents decide what needs attention now or soon.
- **[Create an Action Launcher Deployment in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_create_an_action_launcher_deployment_in_communications_cloud_b2c_agent_console.htm&release=264.0.0&type=5)**  
    Help your agents deliver better customer service by adding actions in the Action Launcher lightning web component. Agents can search and launch an action right from the component to quickly resolve customer requests and issues.
- **[Customize the Engagement Data Model in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_customize_the_engagement_data_model_in_communications_cloud_b2c_agent_console.htm&release=264.0.0&type=5)**  
    The engagement data model stores details (such as start and end date and time, topic, and attendees) about an interaction between a customer and a service agent.
- **[Customize the Billing and Usage Tab Components in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_customization_of_components_used_by_billing_and_usage_tab_in_communications_service_console.htm&release=264.0.0&type=5)**  
    Customize the FlexCards in the Billing and Usage tab to meet your business requirements.
- **[Customize the Service Troubleshooting Flow Components in Communications Service Console](https://help.salesforce.com/s/articleView?id=ind.comms_customization_of_components_used_by_service_troubleshooting_flow_in_comms_service_console.htm&release=264.0.0&type=5)**  
    The Service Troubleshooting feature is built using OmniStudio components. The main Service Troubleshooting OmniScript (sfi/Troubleshooting) uses OmniScript, FlexCards, Integration Procedures, and Data Mappers throughout the troubleshooting flow. You can customize the Service Troubleshooting flow by adding or removing steps in the OmniScript or by modifying the FlexCards and Integration Procedures used as data sources. Consult the following table for detailed information on each OmniScript component used in the Service Troubleshooting flow.