---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f3663a75e3b369ba6837fc0fb4a63768c98eb6f2fa8b3abf55d891c02de9b012
title: System Administration for Order Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_system_administration_241445.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_system_administration_241445.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3100f279b08fa2163625dfeed5a5578da1ab12e576b3894eb077f07f57e4afa6
description: The topics in this section describe the setup and operation of Industries Order Management, as well as integration with various environments. This section also covers security, with a focus on encryption and protecting personally-identifiable information.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# System Administration for Order Management

The topics in this section describe the setup and operation of Industries Order Management, as well as integration with various environments. This section also covers security, with a focus on encryption and protecting personally-identifiable information.

- **[OM Standard: Platform Events for Orchestration](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_standardplatform_events_for_orchestration_241449.htm&release=264.0.0&type=5)**  
    Starting with the Spring '21 release, new Order Management Standard customers use the PlatformEvents mode by default, instead instead of BatchApex mode. Customers using (or upgrading from) earlier versions have to make a few changes.
- **[Order Management Plus Disaster Recovery](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plus_disaster_recovery_241711.htm&release=264.0.0&type=5)**  
    This topic provides an overview of the Disaster Recovery procedures as implemented for Order Management Plus, which runs on Amazon Web Services (AWS).
- **[Order Management Plus: Overview of Synced Delta Objects](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_plusoverview_of_synced_delta_objects_242072.htm&release=264.0.0&type=5)**  
    When a change is made in a synchronizable catalog entity, a job starts that collects all the changes (or "deltas") that have been made to those entities, then pushes those changes to Order Management Plus. Once all the changes are pushed, then Order Management Plus components re-synchronize the catalog cache.
- **[OM Plus Data Event Streaming](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plus_data_event_streaming_242115.htm&release=264.0.0&type=5)**  
    OM Plus can automatically send a list of events to a Kinesis data stream, where you use your own tools to consume the data (for example, load it into your data warehouse for analysis).
- **[Configuring or Running the OM Plus Status Job](https://help.salesforce.com/s/articleView?id=ind.comms_t_configuring_or_running_the_om_plus_status_job_242133.htm&release=264.0.0&type=5)**  
    The OM Plus Status job checks that OM Plus components are running and properly connected to Salesforce. If the job finds that OM Plus is offline, then it sets the status appropriately and new orders are placed in a queue.
- **[Add a Custom Setting to Order Management](https://help.salesforce.com/s/articleView?id=ind.comms_t_add_a_custom_setting_to_order_management_242191.htm&release=264.0.0&type=5)**  
    Sometimes the XOM Custom Setting that you expect to see isn't in the list of Order Management custom settings. In that case, you can add a new custom setting.
- **[OM Plus: Queued Orders](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusqueued_orders_242227.htm&release=264.0.0&type=5)**  
    When orders are submitted from CPQ to Order Management Plus, they are placed in a persistent queue. If Order Management Plus is down, or a catalog synchronization is in progress, the order is held in the queue until communication is restored.
- **[Preventing New User Accounts from Blocking Order Submission](https://help.salesforce.com/s/articleView?id=ind.comms_t_preventing_new_user_accounts_from_blocking_order_submission_242363.htm&release=264.0.0&type=5)**  
    You can avoid product catalog synchronization for new and modified users who do not have access to Order Management Plus.
- **[OM Plus:­ Assign a User Profile to a User](https://help.salesforce.com/s/articleView?id=ind.comms_t_om_plusassign_a_user_profile_to_a_user_242570.htm&release=264.0.0&type=5)**  
    User profiles help you manage user access to Order Management Plus. For example, a user profile can control read or write access or permission to particular functionality such as the Database SQL Query Runner.
- **[Named Credentials Support for Order Management Standard](https://help.salesforce.com/s/articleView?id=ind.comms_t_named_credentials_support_for_order_management_standard_242641.htm&release=264.0.0&type=5)**  
    Salesforce manages all authentication for callouts that specify a named credential as the callout endpoint. A named credential specifies the URL of a callout endpoint and its required authentication parameters in one definition.
- **[Open the XOM Administration Panel](https://help.salesforce.com/s/articleView?id=ind.comms_t_the_vlocity_xom_administration_panel_242653.htm&release=264.0.0&type=5)**  
    The Industries XOM Administration panel provides a single interface to perform many upgrade and maintenance tasks for Industries Order Management. This page describes the main options on the panel and how they work.
- **[XOM Administration Panel Options](https://help.salesforce.com/s/articleView?id=ind.order_mgmt_administration_panel_controls.htm&release=264.0.0&type=5)**  
    The XOM Administration Panel allows you to control many aspects of Industries Order Management.
- **[Order Management Plus: Pushing an Order to Salesforce](https://help.salesforce.com/s/articleView?id=ind.comms_t_order_management_pluspushing_an_order_to_salesforce_242798.htm&release=264.0.0&type=5)**  
    If you experience a sync failure from OM Plus to Salesforce, you can re-initiate the sync.