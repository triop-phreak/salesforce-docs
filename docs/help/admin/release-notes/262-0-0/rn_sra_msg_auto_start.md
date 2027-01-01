---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ce86a644369a3aad38c546f0d70e34180446e0c74e37859380e96b478c74533
title: Start Messaging Service Plans Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_sra_msg_auto_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_auto_start.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54ef0ba66dc96dc1e26404618b6a4e2f32cd583015276648d1c3601fdd6b1f43
description: Service reps start issue resolution for messaging sessions faster with the automatic execution of dynamic service plans once the service plan summary is generated. This feature removes the need for service reps to click Start Plan and allows your service reps to focus on fast-paced, live customer interaction and receive a service plan right away.
products:
  - Cross Cloud
release: "262"
---
# Start Messaging Service Plans Automatically

Service reps start issue resolution for messaging sessions faster with the automatic execution of dynamic service plans once the service plan summary is generated. This feature removes the need for service reps to click Start Plan and allows your service reps to focus on fast-paced, live customer interaction and receive a service plan right away.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature support**: This feature is supported in Service Assistant for Messaging with Enhanced Chat, Facebook, and WhatsApp channels.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To turn on Service Replies for Service Assistant, Salesforce admins need the Service Planner Builder permission set.
- To use the feature, service reps need the Service Planner User permission set.
- To start plans automatically, the ServicePlanner User requires the Agent Messaging Access custom permission set that includes these permissions:
    - App permission: Access Conversations Entries
    - Messaging Sessions object permission: Read, View All Fields

**How:** Complete the Service Assistant for Messaging setup and then turn on Start Plans Automatically from the Messaging tab of the Service Assistant Setup page. When turned on, there’s no Start Plan button shown in the component.

![Auto start messaging service plans shown in the component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/rn_sra_auto_start.png)

#### See Also

- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_msg_setup.htm&language=en_US)