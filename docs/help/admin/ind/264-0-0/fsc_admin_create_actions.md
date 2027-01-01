---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c1b1eca445b58707e2d7042890a8e8339c7da209396c78c2eb11e9daab4aaa0
title: Create and Configure Contextual Actions for Events and Milestones
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_create_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_create_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf9445ca676c8f01de8660e96a3fde6788babe1d2fc0a9140d15cc57b600b13a
description: Agents can quickly create a record and associate it with an event or milestone without leaving the page they’re on. For example, when viewing a car purchase event, the agent can quickly create an opportunity for selling an auto insurance policy. The Opportunity record is automatically associated with the life event. Create relevant actions for events and milestones. Add the actions to the appropriate page layouts so that they appear in the expanded lookup card when an agent hovers over an event or milestone.
products:
  - Manufacturing
release: "264"
---
# Create and Configure Contextual Actions for Events and Milestones

Agents can quickly create a record and associate it with an event or milestone without leaving the page they’re on. For example, when viewing a car purchase event, the agent can quickly create an opportunity for selling an auto insurance policy. The Opportunity record is automatically associated with the life event. Create relevant actions for events and milestones. Add the actions to the appropriate page layouts so that they appear in the expanded lookup card when an agent hovers over an event or milestone.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_events_milestones_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and permissions for Events and Milestones. Then learn about how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

If Action Plans is enabled in your Salesforce org, the New Action Plan action is, by default, available for events and milestones. Create action plan templates for Person Life Event and Business Milestone objects. An agent can choose from these templates when creating an action plan from an event or milestone.

1. From Setup, open **Object Manager**.
2. In the Quick Find box, enter Person Life Event, and then select **Person Life Event**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-events_milestones-264-0-0-production-enus/52b2e90b-16ce-43e8-a8f0-d7cb9359110e/images/icon_note.png)
    
    Note To create actions for business milestones, select **Business Milestone**.
3. Click **Buttons, Links, and Actions**, and then click **New Action**.
4. In the Action Type list, select the type of action that you want to create. For example, select **Create a Record**.
5. In the Target Object list, select the type of object record this action creates, such as a contact or an opportunity.
6. Enter a label for the action. Users see this label as the name of the action.
7. Save your changes.
8. Click **Page Layouts**, and then select the appropriate page layout.
9. On the palette, select **Mobile & Lightning Actions**.
10. Drag the action to the Salesforce Mobile and Lightning Experience Actions section.
11. Save your changes.