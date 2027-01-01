---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c55bf34cac558d14fdbc05e448e83d95814e2a84c6760ee45329272c78550acf
title: Use Agentforce Scheduling Supervisor View in the Legacy Agentforce Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_agentforce_supervisor_view_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0efd71389caf137971aa937e2c537b04380be4e0978af20b74e3836aa9a227f4
description: To make sure Field Service scheduling operations run smoothly, monitor live conversations between AI agents and customers.
products:
  - Field Service
release: "264"
---
# Use Agentforce Scheduling Supervisor View in the Legacy Agentforce Builder

To make sure Field Service scheduling operations run smoothly, monitor live conversations between AI agents and customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Field Service and Foundations. Also available with <strong>Einstein 1 Field Service</strong> Edition or <strong>Agentforce 1 Field Service</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/images/icon_note.png)

Note Agentforce Scheduling Supervisor View is available only when the Field Service Managed Package is installed.

Before you begin, make sure to assign the [required permissions](https://help.salesforce.com/s/articleView?id=service.fs_einstein_agentforce_scheduling_perms.htm&release=264.0.0&type=5 "Create and assign permissions to users.").

With Agentforce Scheduling Supervisor View, dispatchers can easily monitor real-time conversations between AI agents and customers in one place. They can use this view to track scheduling requests and customer responses and make sure agents complete tasks effectively. When a representative is needed, dispatchers can also step in and take over escalated conversations.

For example, a technician calls in to say that they can't make it to their 5:30 PM appointment. The dispatcher needs to move the appointment, so they click the **Rebook with Agentforce** action in the Classic Dispatch Console. A few hours pass, and the dispatcher wants to know what's happening with the appointment. Was it rebooked? Did the customers reply? Did they confirm a new time? The dispatcher clicks the Agentforce Scheduling Supervisor View icon where they can see the status of the conversation linked to the service appointment.

Agentforce Scheduling Supervisor View includes three tabs that show information related to live, escalated, and completed conversations. For each conversation, it shows information related to the linked service appointment, service territory, account, and contact. It also shows the messaging session linked to the service appointment and other relevant details.

![Agentforce Scheduling Supervisor View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_agentforce_supervisor_view.png)

- **[Considerations for Agentforce Scheduling Supervisor View in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_get_started.htm&release=264.0.0&type=5)**  
    Review important considerations for using Agentforce Scheduling Supervisor View.
- **[Work with Agentforce Scheduling Supervisor View for Field Service in the Legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=service.fs_agentforce_supervisor_view_work_in_view.htm&release=264.0.0&type=5)**  
    View real-time scheduling conversations to track scheduling requests and escalations.