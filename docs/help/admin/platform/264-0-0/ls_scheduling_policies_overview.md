---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eddca86f3ebece9e68cf180a4e0f3dbe76f1a4e2e3251e5045ec02234b19c950
title: Define Rules for Finding Appropriate Service Resources in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_scheduling_policies_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e70dcfabbb19431327bcf503a5d924ea0fe5bc824b6fcca355819d47ce89fdc7
description: Use a scheduling policy to enforce rules to help your users find the best service resources for an appointment. The scheduling policy ensures that an appointment meets the criteria that the policy rules define. For example, it considers service resources’ skills and service territory membership when searching for service resources. You can modify the Salesforce Scheduler Default Appointment Scheduling Policy or create custom scheduling policies and associate them with flows or use them in API calls.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Define Rules for Finding Appropriate Service Resources in Salesforce Scheduler

Use a scheduling policy to enforce rules to help your users find the best service resources for an appointment. The scheduling policy ensures that an appointment meets the criteria that the policy rules define. For example, it considers service resources’ skills and service territory membership when searching for service resources. You can modify the Salesforce Scheduler Default Appointment Scheduling Policy or create custom scheduling policies and associate them with flows or use them in API calls.

- **[Scheduling Policy Rules in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies.htm&release=264.0.0&type=5)**  
    Understand the scheduling policy rules that are available in Salesforce Scheduler.
- **[Select Scheduling Policy Rules to Enforce](https://help.salesforce.com/s/articleView?id=platform.ls_scheduling_policies_in_flows.htm&release=264.0.0&type=5)**  
    If you don’t create and use a custom scheduling policy in your flows or API calls, the Default Appointment Scheduling Policy is used. You can edit the Default Appointment Scheduling Policy and select the rules that you want to enforce during appointment scheduling.
- **[Create and Use Custom Scheduling Policies in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_custom_scheduling_policies.htm&release=264.0.0&type=5)**  
    You can use one or more custom scheduling policies in Salesforce Scheduler flows or API calls. For example, you can create two scheduling policies with different appointment start time intervals. Then, customize your flow to invoke one or the other scheduling policy depending on the work type that users select when scheduling an appointment.
- **[Add Service Resource Preferences to Accounts for Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_add_service_resource_preferences_to_accounts.htm&release=264.0.0&type=5)**  
    To promote assignment of required service resources and prevent assignment of excluded service resources to service appointments, designate service resources as required or excluded on accounts.