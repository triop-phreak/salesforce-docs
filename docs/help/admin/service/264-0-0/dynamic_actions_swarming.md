---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e51a5ee3986dd00bde813b228f7023d3210a441b5c50195bf19a12edc98f527a
title: Swarm with Dynamic Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/dynamic_actions_swarming.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.dynamic_actions_swarming.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0959427f9cdcca52168cc87f788a5fa9ecea60ca71b7d349fa40fb8c8afce2a3
description: Use dynamic actions to show swarming flows with rules that streamline your support reps’ experience and help prevent errors. Add rules so that only the appropriate tasks appear in the Edit dropdown based on record criteria. For example, set a rule so that Finish Swarming appears only when a case’s status is set to Closed.
products:
  - Service Cloud
release: "264"
---
# Swarm with Dynamic Actions

Use dynamic actions to show swarming flows with rules that streamline your support reps’ experience and help prevent errors. Add rules so that only the appropriate tasks appear in the Edit dropdown based on record criteria. For example, set a rule so that Finish Swarming appears only when a case’s status is set to Closed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Dynamic actions are ideal if you only want to show Swarming actions when the record meets specific criteria.

![Swarming with quick actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/quick_actions.png)

With dynamic actions, swarming flows appear in a window over the record.

1. Create a quick action of action type Flow for each flow that you want to add to the Console, such as Begin Swarming or Add Member to Swarm.
2. From the management settings of the object you created an action for, click **Page Layout**.
3. Drag your flow action from the Mobile & Lightning Actions section to the Salesforce Mobile and Lightning Experience Actions section of your page layout.
    
    ![Begin Swarming flow highlighted on page layout](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_quick_action_page_layout.png)
4. Save your changes.
5. From Setup, in the Quick Find box, enter Lightning App Builder, and then select **Lightning App Builder**.
6. Select the page layout you want to add your quick action to and click **Edit**.
7. Select the Highlights Panel.
8. Upgrade to Dynamic Actions on the right side of the App Builder. Migrate to start with actions from one of your page layouts, or select **Start from Scratch** to select new actions.
    
    ![Customize dynamic actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/edit_dynamic_actions.png)
9. From the highlights panel settings, click **Add Action**, and then select the quick action you created.
10. Under Set Action Visibility, add filter criteria to determine when the dynamic action is shown to users, such as Status Not Equal to Closed.
    
    ![Filter conditions set to Field Status Not Equal to Closed](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/swarm_dynamic_action_example.png)
11. Choose the order in which your actions appear in the dynamic actions dropdown, and then add any more actions your support reps need before saving.