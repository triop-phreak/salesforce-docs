---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84e4581c6585fed5ff0ea10def1f6c095e514eced336378d66f10a17ffcde9a2
title: Troubleshoot Issues with Appointment Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_troubleshoot_appointment_scheduling_issues.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_troubleshoot_appointment_scheduling_issues.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e81ff08d9eae0c272ef21448d3f527c00b2a9b92036835bc69867a3b7ea0444
description: Verify whether your users have the required field-level permissions to manage appointments. Identify and fix issues related to the availability of records on flow screens that can occur when your users are managing appointments.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Troubleshoot Issues with Appointment Scheduling

Verify whether your users have the required field-level permissions to manage appointments. Identify and fix issues related to the availability of records on flow screens that can occur when your users are managing appointments.

- **[Salesforce Scheduler Troubleshooter](https://help.salesforce.com/s/articleView?id=platform.ls_troubleshoot_issues_with_setup_and_appointment_scheduling.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler uses scheduling policies and other settings and permissions to show records and time slots for appointment scheduling. Salesforce Scheduler Troubleshooter verifies whether the data is set up accurately, users have the relevant permissions, and the object records are shared appropriately. Users with the out-of-the-box System Administrator profile can run Troubleshooter at any time—before or after setup—to identify and fix issues related to org, service resource, and Experience Cloud user setup.
- **[Debug a Salesforce Scheduler Flow as Another User](https://help.salesforce.com/s/articleView?id=platform.ls_debug_a_flow_as_another_user.htm&release=264.0.0&type=5)**  
    Test and debug a flow as another user without logging in as that user. You can troubleshoot a flow by seeing the flow’s debug log as a user sees it.
- **[Checklist to Troubleshoot Flow Screens in Salesforce Scheduler](https://help.salesforce.com/s/articleView?id=platform.ls_functional_checklist_to_troubleshoot_flow_screens.htm&release=264.0.0&type=5)**  
    Salesforce Scheduler uses various settings, policies, and filters to show records on flow screens. When users don't see records on flow screens, troubleshoot using these steps. Before you troubleshoot, check data permissions and field-level permissions to confirm that users have the necessary access.
- **[Field-Level Security (FLS) Permissions Checklist](https://help.salesforce.com/s/articleView?id=platform.ls_fls_perm_checklist.htm&release=264.0.0&type=5)**  
    With field-level security (FLS) settings, you can restrict your users’ access to view and edit specific fields. You can also use FLS settings to provide access to fields that are required to create and modify appointments. If you face FLS permission errors, ensure that users have the necessary field-level permissions.