---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60aefdc61f9ee3f7bbd60bef0b910a60b9d5a080a578c752a3ced58dea4c61bd
title: Add the Custom Action to Command Center for Service Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_add_custom_action_to_supervisor.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_add_custom_action_to_supervisor.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a4c4549b861184ea297fd61af8d78e711fcbee28d4d6e5e6f9a33b082629b448
description: Edit the supervisor configuration to specify which tabs show the custom action. All supervisors assigned to the supervisor configuration can see the action.
products:
  - Service Cloud
release: "264"
---
# Add the Custom Action to Command Center for Service Tabs

Edit the supervisor configuration to specify which tabs show the custom action. All supervisors assigned to the supervisor configuration can see the action.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d141200e55">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d141200e55 ">To set up custom actions in Command Center for Service:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d141200e55 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Supervisor Configurations, and select **Supervisor Configurations**.
2. Select an existing supervisor configuration, or create one.
3. In the Define Actions section of the supervisor configuration, select the tab, and then move the custom action to the Selected Actions box.
    
    The custom action button name is the same as its underlying screen flow name. You can add up to 10 actions on each tab.
    
    ![The Supervisor Configuration shows the skills, actions and tabs that can be selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_command_center_for_service_supervisor_config_custom_action.png)
4. Save the supervisor configuration.

Like system actions, custom actions appear as buttons on the Command Center for Service tab. System actions are actions provided by default. Custom actions are actions that you can add to Command Center for Service tabs.

![The Send Email custom action button appears on the Service Reps tab in Command Center for Service.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/omnichannel/omnichannel_command_center_for_service_custom_action.png)