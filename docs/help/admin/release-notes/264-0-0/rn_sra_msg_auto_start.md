---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e06b2dfc60db2c11c77ca67a4b63a8a282f7de85836d6fa7b9ad000d91049612
title: Start Messaging Service Plans Automatically
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_sra_msg_auto_start.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_auto_start.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: deca72919f3483fb0cb0b208ea744d935d3c68b42b67b4ccf8f6f087a1b9dea4
description: Service reps start issue resolution for messaging sessions faster with the automatic execution of dynamic service plans once the service plan summary is generated. This feature removes the need for service reps to click Start Plan and allows your service reps to focus on fast-paced, live customer interaction and receive a service plan right away.
products:
  - Cross Cloud
release: "264"
---
# Start Messaging Service Plans Automatically

Service reps start issue resolution for messaging sessions faster with the automatic execution of dynamic service plans once the service plan summary is generated. This feature removes the need for service reps to click Start Plan and allows your service reps to focus on fast-paced, live customer interaction and receive a service plan right away.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note Starting November 3, 2026, the **Start Plans Automatically** setting moves to the **Faster** plan speed in the **Choose Your Plan Speed** section. For details, see [Choose When Messaging Dynamic Service Plans Start](https://help.salesforce.com/s/articleView?id=release-notes.rn_sra_msg_skip_summary.htm&release=264.0.0&type=5 "Service Assistant for Messaging now skips the service plan summary and shows the first step of the dynamic plan right away, so reps start resolving customer issues faster. Previously, reps waited for the service plan summary to generate and then clicked Start Plan to see the first step. Alternatively, if you turned on Start Plans Automatically was on, service reps waited for the service plan summary to generate and then the first step appeared automatically after the summary.").

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with the Agentforce for Service or Agentforce 1 add-ons. This feature requires the Service Planner and Adaptive Experience add-ons.

**Feature support**: This feature is supported in Service Assistant for Messaging.

**When:** This feature is available starting July 21, 2026.

**Who:**

- To turn on Service Replies for Service Assistant, Salesforce admins need the Service Planner Builder permission set.
- To use the feature, service reps need the Service Planner User permission set.
- To start plans automatically, the ServicePlanner User requires the Agent Messaging Access custom permission set that includes these permissions:
    - App permission: Access Conversations Entries
    - Messaging Sessions object permission: Read, View All Fields

**How:** Complete the Service Assistant for Messaging setup and then turn on Start Plans Automatically from the Messaging tab of the Service Assistant Setup page. When turned on, there’s no Start Plan button shown in the component.

![Auto start messaging service plans shown in the component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/rn_sra_auto_start.png)

#### See Also

- [_Salesforce Help_: Set Up Service Assistant for Messaging](https://help.salesforce.com/s/articleView?id=service.sp_msg_setup.htm&language=en_US)