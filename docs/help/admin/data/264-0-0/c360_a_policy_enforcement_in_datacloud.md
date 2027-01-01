---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d084394efc2fd6f02007634eda3c5631e4aa7b611540169aa2e297c279db692
title: Policy Enforcement in Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_policy_enforcement_in_datacloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_policy_enforcement_in_datacloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 548afeb933fea95f93ee91f2f331da5f8b4175194872154b1769402e21548128
description: Policies are enforced across different feature areas in Data 360 depending on whether the user is creating or consuming data. Policy enforcement doesn't take effect immediately in dashboards.
products:
  - Data 360
release: "264"
---
# Policy Enforcement in Data 360

Policies are enforced across different feature areas in Data 360 depending on whether the user is creating or consuming data. Policy enforcement doesn't take effect immediately in dashboards.

To ensure policies are applied correctly, refresh the dashboard or clear the cache.

- **[Policy Behavior When Creating Data Streams and Data Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_creating_streams_objects_in_datacloud.htm&release=264.0.0&type=5)**  
    When you create data streams, data lake objects (DLOs), or data model objects (DMOs), Data 360 enforces access policies to make sure you can only interact with the objects and fields you're allowed to use.
- **[Policy Behavior When Consuming Data Streams and Data Objects](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_consuming_streams_objects_in_datacloud.htm&release=264.0.0&type=5)**  
    When you view or work with data objects in Data 360, access policies determine what you can see and use.
- **[Policy Behavior When Querying Data](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_when_querying_data_in_datacloud.htm&release=264.0.0&type=5)**  
    When you query data in Data 360, whether through Data Explorer, Profile Explorer, or Tableau, governance policies control what you can retrieve. Even if metadata is visible in the UI, actual access is enforced at query time to protect sensitive data.
- **[Policy Behavior on Process Definitions](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_on_process_definitions_in_datacloud.htm&release=264.0.0&type=5)**  
    Data 360 process definitions describe the workflows and tasks used to manage data such as data streams, transformations, calculated insights, segments, and identity resolution. These definitions help standardize how data operations are created and executed. Data governance policies are enforced when users create or consume these definitions.
- **[Policy Behavior on Core Applications in Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_policy_behavior_core_applications_in_datacloud.htm&release=264.0.0&type=5)**  
    Core applications such as Related Lists and Copy Field Enrichment follow specific policy behaviors. While some features honor user-level access controls, others run in system mode and require additional security measures at the CRM level.