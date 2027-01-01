---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84238209049ecae09556f6296ca30df37da38af8ba14ebe7a6b0c0afad4a81f3
title: Add Custom Personalization Interactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_add_custom_personalization_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_add_custom_personalization_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9b61b482aaeeee69678fcf273bbaf83ca977e852e6d2fdcea3342eab395152d
description: "The Distributed Marketing personalization flow includes these interaction tabs: Edit and Send Settings. Add one or more interaction tabs for more complex use cases, such as carbon copying or sending to alternate email addresses. To extend Distributed Marketing interactions, create a custom external integration Lightning component, register it with Distributed Marketing, and name the new tab in Distributed Marketing Administration."
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Add Custom Personalization Interactions

The Distributed Marketing personalization flow includes these interaction tabs: Edit and Send Settings. Add one or more interaction tabs for more complex use cases, such as carbon copying or sending to alternate email addresses. To extend Distributed Marketing interactions, create a custom external integration Lightning component, register it with Distributed Marketing, and name the new tab in Distributed Marketing Administration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11069e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e38 ">To add custom personalization interactions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11069e38 ">DMAdministrator License permission set and Administrator permission (mcdm_15
              namespace)</td>

          </tr>
        </tbody>
      </table>

All Custom Personalization Interactions can add and modify the same custom data properties for each member. Two separate custom tabs can overwrite each other if you save changes using the same data properties. This can cause conflicts or, if intentional, can enable multiple tabs to work together.

1. **[Configure an External Integration Component](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_configure_external_integration_component.htm&release=264.0.0&type=5)**  
    The first step to create an interaction in Distributed Marketing is to configure an external integration component. Your component works with Distributed Marketing as follows.
2. **[Register Component with Distributed Marketing](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_register_component.htm&release=264.0.0&type=5)**  
    After building the external integration component for the new interaction tab, register your component with Distributed Marketing. This registration allows Distributed Marketing to render your custom interaction within the personalization modal. Insert a mcdm\_15\_\_JourneyApprovalsPlugin\_\_c record for the external integration component.
3. **[Name the Custom Tab](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_name_custom_tab.htm&release=264.0.0&type=5)**  
    To complete the setup of your new personalization interaction in Distributed Marketing, name the custom tab for the component you created and registered. If you don’t name the tab, the tab name defaults to More.
4. **[Remove a Custom Personalization Interaction](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_remove_personalization_interaction.htm&release=264.0.0&type=5)**  
    To remove your custom interaction from the personalization modal in Distributed Marketing, delete the registered external integration component.
5. **[Custom Personalization Interaction Examples](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_cpi_examples.htm&release=264.0.0&type=5)**  
    Use these common use case examples to guide your custom personalization interaction setup in Marketing Cloud Engagement.

#### See Also

- [Components](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/intro_components.htm)