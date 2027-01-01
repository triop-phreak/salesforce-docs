---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7d8efba04535464948d5e5856f6cddb960158fd846833dc7b2f6783e602a1f46
title: Add the Action Launcher Component to a Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/add_the_action_launcher_component_to_a_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ad95b8df46566dd78d8941fa9c8452d7b1b6a3eb1b628296641f629caacd6f8
description: Make the Action Launcher component available to your users by adding the component to the required Lightning record page and selecting a deployment or service catalog. Users can then search for and launch the actions included in the deployment or the service processes included in the service catalog.
products:
  - Manufacturing
release: "264"
---
# Add the Action Launcher Component to a Page

Make the Action Launcher component available to your users by adding the component to the required Lightning record page and selecting a deployment or service catalog. Users can then search for and launch the actions included in the deployment or the service processes included in the service catalog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2020e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2020e80 ">To add the Action Launcher component to a page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2020e80 ">Industry Service Excellence permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2020e80 ">To give users access to service catalogs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2020e80 ">
              <p>Manage Product Catalog </p>
              <p style="margin-bottom:0;">AND Manage Unified Catalog</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit a record page in Lightning App Builder.
2. Drag the **Action Launcher** component onto the page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_tip.png)
    
    Tip We recommend that you add the component to the top-center region of the page to make the component easily accessible.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note You can add the component to the Lightning console and to the standard navigation pages for most objects. For more information about supported objects, see [Lightning Flow for Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/guided_engagement_support.htm) (English only).
3. To specify the actions that users can search for and initiate from the component, in the component properties pane, from the Action Launcher Configuration dropdown, select an option: **Action Launcher deployment**, **Service Catalog**, or **Unified Catalog**. If you are using context definitions, make sure that you’ve activated the associated context definitions because this activation updates the configuration options in the dropdown. See [Activate Context Definitions](https://help.salesforce.com/s/articleView?id=ind.context_service_activate_context_definition.htm&language=en_US).
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_tip.png)
    
    Tip You can reuse a deployment on multiple pages.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note The object record page containing Action Launcher determines the deployments available for selection. Consider deployments A, B, and C. Actions in Deployment A are related to Accounts. Actions in Deployment B are related to Cases. Actions in Deployment C are related to Accounts and Cases. You can see and select only deployments A and C when you add Action Launcher to the Accounts record page. Similarly, you can select only deployments B and C when you add Action Launcher to the Cases record page.
4. If you select the Action Launcher Deployment option, select a deployment from the Action Launcher Deployment field. If you select the Service Catalog or Unified Catalog option, select a service catalog from the Service Catalog field and then select an expression set.
5. To customize the Action Launcher title, add languages for translation.
    
    To add translation languages, see [Add Translation Languages and Translators](https://help.salesforce.com/s/articleView?id=platform.ls_add_translation_language_and_translators.htm&type=5&language=en_US).
6. Create a custom label and specify the translation information for the supported languages.
    
    To create a custom label and translate it, see [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US).
7. Enter a custom title in the {!$Label.customLabelName} format in the Action Launcher Title field.
8. To add a prompt template, click **Action Launcher Prompt Template** and select a template. See [Create an Action Launcher Prompt Template](https://help.salesforce.com/s/articleView?id=ind.action_launcher_create_an_action_launcher_prompt_template.htm&release=264.0.0&type=5 "Configure an Einstein prompt template to instruct the generative AI engine about how to derive the action's purpose from text, such as the case subject and description.").
9. To rename the button label that shows the search results, enter the name in the Show Topics Label field.
10. Save your changes, and then activate your page, if necessary.

#### See Also

- [Launch Actions](https://help.salesforce.com/s/articleView?id=ind.launch_action_launcher.htm&release=264.0.0&type=5 "Complete your work quickly by launching actions easily from the Action Launcher component.")
- [Customize Lightning Pages for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&type=5&language=en_US)
- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)