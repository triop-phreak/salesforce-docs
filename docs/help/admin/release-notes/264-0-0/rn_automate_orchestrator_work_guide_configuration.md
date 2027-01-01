---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 03fe48e82e30988478352b8c41acb534151559ab09493dd0553d74dececab991
title: Open the Next Work Item from the Same Orchestration Run
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_orchestrator_work_guide_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_orchestrator_work_guide_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d6c7e56ec1212ff6edbebb847d1ae1ea039898ea29d6453f30d92737f01a3ed
description: Help users complete their assigned work items from the same orchestration run without returning to the list view. When a user completes a work item, the Orchestration Work Guide opens the next work item from the same orchestration run. If the user has no remaining work items from the same run, the component shows their updated work item list for the current record. The Automatically Open Next Work Item option is available in both Lightning App Builder and Experience Builder.
products:
  - Cross Cloud
release: "264"
---
# Open the Next Work Item from the Same Orchestration Run

Help users complete their assigned work items from the same orchestration run without returning to the list view. When a user completes a work item, the Orchestration Work Guide opens the next work item from the same orchestration run. If the user has no remaining work items from the same run, the component shows their updated work item list for the current record. The Automatically Open Next Work Item option is available in both Lightning App Builder and Experience Builder.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**Who:** To customize record page layouts, Lightning App Builder requires that you have the Customize Application permission. To customize an object detail page, Experience Cloud requires you to be a member of the site and have the Create and Set Up Experiences permission, or be a member of the site and an experience admin.

**How:** If the Orchestration Work Guide component is on a page in Lightning App Builder or Experience Builder, select the component. Otherwise, in Lightning App Builder, add the Orchestration Work Guide component to a record page layout. In Experience Builder, add the component to an object detail page.

In the Orchestration Work Guide properties panel, select **Automatically Open Next Work Item**. This option is off by default.

#### See Also

- [_Salesforce Help_: Make Assigned Work Items Accessible on a Record Page](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide.htm&type=5&language=en_US)
- [_Salesforce Help_: Make Assigned Work Items Accessible on an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.orchestrator_build_add_work_guide_external.htm&type=5&language=en_US)