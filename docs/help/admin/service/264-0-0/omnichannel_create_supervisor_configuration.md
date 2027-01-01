---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bb67d706268f27fce7f9e4f32725415fa2d70cc04122fdf5224d9820cd8689f
title: Change What Supervisors See in Command Center for Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/omnichannel_create_supervisor_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.omnichannel_create_supervisor_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56684677a296ca8e1fd5018cda05417e403f2e518641dc73623aba4816770181
description: Use a supervisor configuration to set which Command Center for Service tabs are visible, their order, and add custom tabs. You can specify which service reps, queues, skills, and actions a group of supervisors can see. To give your reps more privacy, hide the service rep timeline from these supervisors. You can set up a separate supervisor configuration for each group of supervisors.
products:
  - Service Cloud
release: "264"
---
# Change What Supervisors See in Command Center for Service

Use a supervisor configuration to set which Command Center for Service tabs are visible, their order, and add custom tabs. You can specify which service reps, queues, skills, and actions a group of supervisors can see. To give your reps more privacy, hide the service rep timeline from these supervisors. You can set up a separate supervisor configuration for each group of supervisors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d115114e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d115114e57 ">To set up Omni-Channel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d115114e57 ">“Customize Application”</td>

          </tr>
        </tbody>
      </table>

You can’t add users to supervisor configurations via roles or “Grant Access Using Hierarchies.” Supervisor configurations only support users who are directly assigned to a public group.

1. From Setup, enter Supervisor Configurations in the Quick Find box, then select **Supervisor Configurations**.
2. Click **New**.
3. Enter a name for your configuration. The Developer Name populates automatically.
4. To assign supervisors to the configuration, select users or their profiles in the Which Supervisors Are Impacted? section. A user configuration overrides a user profile configuration. Only users who have a service presence status assigned to them via permission set or profile appear in the Available Users list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note This configuration doesn’t change the supervisors’ access to reps, queues, or skills. It filters what they see on the Command Center for Service tabs only.
5. To filter the reps that these supervisors can see in the Service Reps tab of Command Center for Service, add at least one rep or public group in the Select Visible Agents section.
    
    When searching for a public group by name, a maximum of 2,000 public groups appear in the search results.
    
    The reps that you select are the ones that supervisors see in Command Center for Service. Command Center for Service shows active and inactive reps. Your selections also filter the data used to calculate the metrics on the Wallboard tab.
6. To filter the AI agents that these supervisors can see in the Agentforce Agents tab of Command Center for Service, add at least one agent in the Select Visible Agentforce Agents section.
    
    The AI agents that you select are the ones that supervisors see in Command Center for Service.
7. To filter queues from the Queues Backlog and In-Progress Work tabs, select at least one queue in the Select Visible Queues section.
    
    For example, to provide better support for cases from top accounts, filter the Queues Backlog tab to show only those accounts. These selections filter the data used to calculate the metrics on the Wallboard tab.
    
    When a supervisor [changes queues assigned to reps](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_change_queues_skills_assigned_to_agent.htm&language=en_US), only the queues specified in their supervisor configuration are shown. If there’s no supervisor configuration for that supervisor, all queues are shown.
8. To filter skills from the Skills Backlog tab, select the skills in the Define Visible Skills section. You also have to specify whether to show work items with at least one specific skill or all specified skills.
    
    These selections filter the data used to calculate the metrics on the Wallboard tab.
    
    You can select up to 30 skills.
9. To show an action in an Command Center for Service tab, in the Define Actions section, select the tab, and then move the action to the Selected Actions column.
    
    The Define Actions section shows system and custom actions. You can add up to 10 actions on each tab. Use the Up and Down arrows to reorder the selected actions.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)
    
    Note If you add a custom action in the supervisor configuration, to see the action in Command Center for Service, a supervisor either needs the "Run Flows" user permission, the Flow User field enabled on their user detail page, or access to the flow if **Override default behavior and restrict access to enabled profiles or permission sets** is selected for the flow.
10. To select the visible tabs in Command Center for Service, scroll to the Define Visible Tabs section and move tabs to the Selected Tabs list.
    
    Tabs appear in Command Center for Service in the order shown in the Selected Tabs list. You can create custom tabs via the [Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_overview.htm&language=en_US), using the [Command Center for Service Page](https://help.salesforce.com/s/articleView?id=platform.lightning_page_types.htm&language=en_US) page type. This feature is available only in Enhanced Omni-Channel.
11. To give your reps more privacy, select **Hide the agent timeline from these supervisors**.
12. Click **Save**.

#### See Also

- [Show the Default Actions on Command Center for Service Tabs](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_default_actions_omni_supervisor.htm&release=264.0.0&type=5 "To enable supervisors to take action from Command Center for Service, set up the default actions. For example, enable the Change Queues and Change Skills action buttons on the Agents tab so supervisors can change the queues and skills assigned to service reps right from where they work.")
- [Setting Up Custom Actions on Command Center for Service Tabs](https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_custom_actions.htm&release=264.0.0&type=5 "Improve supervisor productivity and contact center efficiency by adding custom actions to Command Center for Service. For example, add actions that let supervisors send emails or Slack messages to support reps, reassign work in a queue, or assign a support rep to a different shift. Supervisors invoke these actions on the selected support reps, queues, or work items in an Command Center for Service tab.")
- [Change a User's Queues and Skills with Command Center for Service](https://help.salesforce.com/articleView?id=service.omnichannel_supervisor_change_queues_skills_assigned_to_agent.htm&type=5&language=en_US)
- [Create Custom Tabs for Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_supervisor_create_custom_tabs.htm&release=264.0.0&type=5 "Take advantage of the power of Command Center for Service by creating bespoke tabs for supervisors. Embed your own apps, components, or metrics on an Command Center for Service tab and share your page on the App Exchange, or use the custom tab for your own needs.")
- [Show All Offline Service Reps in Command Center for Service](https://help.salesforce.com/s/articleView?id=service.omnichannel_show_offline_agents_in_supervisor.htm&release=264.0.0&type=5 "Supervisors can monitor service reps and their work in the Agents tab of Command Center for Service. By default, supervisors can view all online service reps. Supervisors can also view offline service reps, if the supervisors have read access on the Service Resource object.")