---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7f8e824babe8b69a94883ae414ac58253a79763f11c3ce6e97b09f4d270e117
title: Open the Next Work Item from the Same Running Flow Approval Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_orchestrator_work_guide_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_orchestrator_work_guide_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 59884815255b6ac77d41e5d5b95664fef32deb3f5394807a808eeed859754c93
description: Help users complete their assigned approval work items from the same running flow approval process without returning to the list view. When a user completes a work item, the Orchestration Work Guide opens the next work item from the same running flow approval process. If the user has no remaining work items, the component shows their updated work item list for the current record. The Automatically Open Next Work Item option is available in both Lightning App Builder and Experience Builder.
products:
  - Cross Cloud
release: "264"
---
# Open the Next Work Item from the Same Running Flow Approval Process

Help users complete their assigned approval work items from the same running flow approval process without returning to the list view. When a user completes a work item, the Orchestration Work Guide opens the next work item from the same running flow approval process. If the user has no remaining work items, the component shows their updated work item list for the current record. The Automatically Open Next Work Item option is available in both Lightning App Builder and Experience Builder.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**Who:** To customize record page layouts, Lightning App Builder requires that you have the Customize Application permission. To customize an object detail page, Experience Cloud requires you to be a member of the site and have the Create and Set Up Experiences permission, or be a member of the site and an experience admin.

**How:** If the Orchestration Work Guide component is on a page in Lightning App Builder or Experience Builder, select the component. Otherwise, in Lightning App Builder, add the Orchestration Work Guide component to a record page layout. In Experience Builder, add the component to an object detail page.

In the Orchestration Work Guide properties panel, select **Automatically Open Next Work Item**. This option is off by default.

#### See Also

- [_Salesforce Help_: Make Assigned Approval Work Items Accessible on a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide.htm&type=5&language=en_US)
- [_Salesforce Help_: Make Assigned Approval Work Items Accessible on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_build_add_work_guide_external.htm&type=5&language=en_US)