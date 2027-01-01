---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca31cca06012bb58a49a2d583475f9d9c03851cb363b2dd95ba34426a717cc8d
title: Integrate Service Processes with Action Launcher
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/integrate_service_catalog_with_action_launcher.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.integrate_service_catalog_with_action_launcher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46907e6d45e13a2a2df57d235cee4b7a547c98602557007434f11ef129ef949c
description: Help your contact center agents (CCAs) to search for and launch service processes instantly through Action Launcher. Service processes use OmniScripts and flows to provide a smooth and effortless customer service experience to CCAs.
products:
  - Manufacturing
release: "264"
---
# Integrate Service Processes with Action Launcher

Help your contact center agents (CCAs) to search for and launch service processes instantly through Action Launcher. Service processes use OmniScripts and flows to provide a smooth and effortless customer service experience to CCAs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3606e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3606e80 ">To give users access to Action Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3606e80 ">Industry Service Excellence permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3606e80 ">To give users access to service processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3606e80 ">Manage Product Catalog</td>

          </tr>
        </tbody>
      </table>

1. Edit a record page in Lightning App Builder.
2. Drag the **Action Launcher** component onto the page.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_tip.png)
    
    Tip We recommend that you add the component to the top-center area of the page to make the component easily accessible.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_launcher-264-0-0-production-enus/ce5768ef-9d08-486c-a2fc-b385fc0da1a7/images/icon_note.png)
    
    Note You can add the component to the Lightning console and to the standard navigation pages for most objects. For more information about supported objects, see [Lightning Flow for Service Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.salesforce_guided_engagement.meta/salesforce_guided_engagement/guided_engagement_support.htm) (English only).
3. To specify the service processes that users can find and initiate from Action Launcher, in the component properties pane, select **Service catalog** or **Unified catalog** from the Action Launcher Configuration dropdown.
    
    To create a service process using Service Process Studio, see [Service Process Studio](https://help.salesforce.com/s/articleView?id=ind.service_process_studio.htm&type=5&language=en_US). If you create a service process using Unified Catalog, see [Unified Catalog](https://help.salesforce.com/s/articleView?id=ind.unified_catalog_intro.htm&type=5&language=en_US).
4. Select a catalog that contains service processes.
    
    To create a service catalog using Product Catalog Management, see [Create a Catalog](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_a_catalog.htm&type=5&language=en_US). When you create a catalog, choose Service Process as the catalog type. If you selected Unified Catalog in the previous step, select a catalog created by using Unified Catalog.
5. Select an expression set.
    
    An expression set comprises the rules that govern whether a contact center agent has access to a service process or not. To create an expression set, see [Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US).
6. To customize the Action Launcher title, add languages for translation.
    
    To add translation languages, see [Add Translation Languages and Translators](https://help.salesforce.com/s/articleView?id=platform.ls_add_translation_language_and_translators.htm&type=5&language=en_US).
7. Create a custom label and specify the translation information for the supported languages.
    
    To create a custom label and to translate it, see [Custom Labels](https://help.salesforce.com/s/articleView?id=platform.cl_about.htm&type=5&language=en_US).
8. Enter a custom title in the {!$Label.customLabelName} format in the Action Launcher Title box.
9. Save your changes, and then activate your page, if necessary.