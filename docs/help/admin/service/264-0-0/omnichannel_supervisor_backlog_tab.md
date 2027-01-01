---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fd91e5a1ba1acc32ed6279e2e410bac0ef283a2302f878e85d40978de6c8169d
title: Skills Backlog Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_supervisor_backlog_tab.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_backlog_tab.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f7230a892ab873c8b1192eb45c2ad0f26a9665ada4023a8a77169f16cfb8a53
description: See pending work items for skills-based routing in the Command Center for Service Skills Backlog tab. The Skills Backlog tab is shown only if you have skills-based routing enabled in your org.
products:
  - Service Cloud
release: "264"
---
# Skills Backlog Tab

See pending work items for skills-based routing in the Command Center for Service Skills Backlog tab. The Skills Backlog tab is shown only if you have skills-based routing enabled in your org.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Keep an eye on your backlog of unassigned work items using the Skills Backlog Summary view in the Skills Backlog tab. You can see your backlog’s work item types, work item details, skills, priority, work size, and wait times. The Skills Backlog Summary gives you an overview of the pending work items and the skills that are required to address these work items.

![Command Center for Service Skills Backlog Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/skillSummary.png)

Skills are assigned to work items by the PendingServiceRouting. If there isn’t a service rep available who possesses the required skills, then the work item is placed in the backlog. You can see whether you need more service reps with certain skills by looking at the skills assigned to the work items in the Skills Backlog.

To drill down and see work items that require a specific set of skills, go to the Skills Backlog Summary and select one or more skills in the Skills column. The Skill view shows all pending work items that require any or all of the selected skills. You can see the skills needed and the skill level needed, in addition to the priority, work size, and waiting time for each work item.

![Skills view of Command Center for Service Skills Backlog Tab](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/skillDetail.png)

- **[Skills Backlog Tab Fields](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_backlog_tab_fields.htm&release=264.0.0&type=5)**  
    Fields for the Command Center for Service Skills Backlog tab. The Skills Backlog tab is available only in orgs that use skills-based routing for Omni-Channel.