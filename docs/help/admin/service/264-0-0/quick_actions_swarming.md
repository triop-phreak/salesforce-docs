---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d864dac201d3961ce8dcfd9f33900e77add740f4c808b4f61845c46f2c60afb0
title: Swarm with Quick Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/quick_actions_swarming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.quick_actions_swarming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f56662919dcf68ad564d7a6c1d5fcf0f2b156c0a2e1b10828cf3009f506e3d72
description: Swarming with quick actions runs the flow in the publisher under the Feed component instead of in a tab or window. When support reps use a quick action to run a flow, they can view exterior Lightning page components while running a flow so that they can see and access more information about a record.
products:
  - Service Cloud
release: "264"
---
# Swarm with Quick Actions

Swarming with quick actions runs the flow in the publisher under the Feed component instead of in a tab or window. When support reps use a quick action to run a flow, they can view exterior Lightning page components while running a flow so that they can see and access more information about a record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_tip.png)

Tip Quick actions are ideal if you don’t want Swarming actions to occupy too much space on your page layouts.

1. Create a quick action of action type Flow for each flow that you want to add to the Console, such as Begin Swarming or Add Member to Swarm.
    
    ![Swarming with dynamic actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/dynamic_actions.png)
2. From the management settings of the object you created an action for, click **Page Layouts**.
3. Drag your flow action from the Mobile & Lightning Actions section to the Salesforce Mobile and Lightning Experience Actions section of your page layout.
    
    ![Begin Swarming flow highlighted on page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_quick_action_page_layout.png)
4. Save your changes.

Support reps can now launch a swarming flow from the record’s Feed.

#### See Also

- [How Page Layout Elements Display in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.layouts_in_lex.htm&type=5&language=en_US)
- [Quick Actions](https://help.salesforce.com/s/articleView?id=platform.actions_overview.htm&type=5&language=en_US)