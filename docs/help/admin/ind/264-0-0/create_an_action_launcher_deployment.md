---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b7581ea419b29a3f9818dc57b772d5a9c2bf8bfca339f93cac2366c5cc512c5
title: Create an Action Launcher Deployment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/create_an_action_launcher_deployment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.create_an_action_launcher_deployment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 967805b7a42f19c4a2469f006c118869e42e536d734d49f9f93e0ec6b4abdd3e
description: Create a deployment that includes the component settings for the Action Launcher component. The settings determine the actions, such as flows, flow orchestrations, Omniscripts, and quick actions, which users can initiate from the Action Launcher search results. The Action Launcher component includes RecordAction junction objects, which associate an action with the parent record.
products:
  - Manufacturing
release: "264"
---
# Create an Action Launcher Deployment

Create a deployment that includes the component settings for the Action Launcher component. The settings determine the actions, such as flows, flow orchestrations, Omniscripts, and quick actions, which users can initiate from the Action Launcher search results. The Action Launcher component includes RecordAction junction objects, which associate an action with the parent record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2227e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2227e80 ">To create an Action Launcher deployment:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2227e80 ">Industry Service Excellence permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2227e80 ">To give users access to Omniscripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2227e80 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

Before you configure a deployment, set up the flows, flow orchestrations, Omniscripts, and quick actions that you want to show in the component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)

Note You can't launch headless quick actions from Action Launcher because they don't open a modal window.

1. From Setup, in the Quick Find box, enter Action Launcher, and then select **Deployments**.
2. Click **New Deployment**.
3. Name your deployment.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note Deployment names can’t contain special characters except underscores and can’t exceed 40 characters. Special characters other than underscores are automatically removed from the API Name field.
4. Select one or more action types.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note The OmniScripts checkbox is visible only if Omnistudio is installed in the Salesforce org.
5. Select up to 10 objects for which you want to show specific quick actions.
    
    A list of custom objects and allowlisted standard objects appears.
    
    You can associate quick actions with specific objects to give the quick actions an object-specific, rather than global, context. When a user opens a page for a selected object, the component lists the global- and object-specific quick actions. On other pages, the component shows only the global quick actions.
    
    For example, you define an object-specific quick action for Contacts. To show this quick action in the component on Contact pages, add Contact as a context object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note Flows, flow orchestrations, and Omniscripts always have a global context.
6. Select the actions to launch at run time.
    
    You can add up to 1,000 actions in a deployment. Custom Aura components implementing these interfaces in the .cmp file are available for selection: lightning:isUrlAddressable, flexipage:availableForAllPageTypes, forceCommunity:availableForAllPageTypes.
    
    ![The New Deployment window, showing actions with nonglobal context](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_context.png)
    
    - The Action Label column (1) shows the name of actions.
        
        - To modify the Omniscript names, go to **OmniStudio** | **OmniScript** | **Setup** and change the value of the Console Tab Title field.
        - To localize the name of an Omniscript, create a custom label with the translated text and include the custom label in the Console Tab Title field. Depending on the locale of users, Action Launcher shows the name of the Omniscript in the appropriate language.
        - The setup flow shows the Aura components that implement `lightning:isUrlAddressable` and `flexipage:availableForAllPageTypes` tags.
        
        ![Console tab title field](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_omnistudio_console_tab_title.png)
    - A hyphen in the Context column (2) indicates a global flow, flow orchestration, or Omniscript action.
    - The Context column shows Global (3) for a global quick action and the object name for an object-specific quick action.
7. If you want, you can select up to 10 frequently used actions to show on Action Launcher by clicking ![Plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_plus.png) next to an action.
    
    ![images/The New Deployment window, showing frequently used actions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_frequently_used_actions.png)
    
    - To remove a selected action from Action Launcher, click ![Cross icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_cross.png).
    - To reorder the actions, drag the actions to a different position on Action Launcher.
        
        The ![Valid drop point icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/action_launcher/images/action_launcher_valid_drop_point.png) icon indicates a valid place to drop the action.
    - To search for specific actions, use the search field.
8. Save your changes.
9. Go to Lightning App Builder.

Next, add the Action Launcher component to the appropriate Lightning record page.

#### See Also

- [Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&release=264.0.0&type=5 "Make the Action Launcher component available to your users by adding the component to the required Lightning record page and selecting a deployment or service catalog. Users can then search for and launch the actions included in the deployment or the service processes included in the service catalog.")
- [Translate Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_translate_edit.htm&type=5&language=en_US)
- [Add Translated Languages and Translators](https://help.salesforce.com/s/articleView?id=platform.adding_and_editing_translated_languages.htm&type=5&language=en_US)
- [Create Headless Quick Actions](https://developer.salesforce.com/docs/platform/lwc/guide/use-quick-actions-headless.html)