---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58eb46418c8f5118453f0ed4b0a4dccba36539563c1f5497a17c7c142201e9bf
title: Make Approval Work Items Accessible to Assigned Approvers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_automated_approvals_build_make_work_accessible.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_make_work_accessible.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3f4d2dcb61e2c4a38b0cf4b08500a8c60a9e6e06e7f28f45758325442d259971
description: When an orchestration run associated with an approval submission runs an approval step, by default, it emails a notification to the assigned approver, group, or queue and their delegates. Internal users and credentialed Experience Cloud site visitors can complete their assigned work in multiple ways.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Make Approval Work Items Accessible to Assigned Approvers

When an orchestration run associated with an approval submission runs an approval step, by default, it emails a notification to the assigned approver, group, or queue and their delegates. Internal users and credentialed Experience Cloud site visitors can complete their assigned work in multiple ways.

- **[Add an Approval Work Item List Object Page to an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_orchestration_work_item_page.htm&release=264.0.0&type=5)**  
    Internal users can view and manage their assigned work from the Approvals app or the Approval Work Items list view. Add the Approval work item List object page to your Aura or LWR site so that credentialed site visitors can see and access their assigned approvals work items.
- **[Make Assigned Approval Work Items Accessible on a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide.htm&release=264.0.0&type=5)**  
    Add the Orchestration Work Guide component to the record page layouts for record types referenced by approval steps. Configure the component so that assigned users can access and complete their approval work items.
- **[Make Assigned Approval Work Items Accessible on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide_external.htm&release=264.0.0&type=5)**  
    Add the Orchestration Work Guide component to the related record page in your Aura and LWR sites for record types referenced by approval steps.