---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b150db4dd8023a05bcbc431c854fa2a1217ebd53a9105d497aa5dc12d1047e41
title: Override Standard Buttons and Tab Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/links_customize_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.links_customize_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: abd051622df7ce5920b6019c6999af593c812eb3f4092096f2848ca574ba901e
description: You can override the behavior of standard buttons—like New, View, or Edit—in Salesforce Classic, Lightning Experience, and mobile independently. You can also override the tab home page that displays when a user clicks a standard, custom, or external object tab.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Override Standard Buttons and Tab Home Pages

You can override the behavior of standard buttons—like New, View, or Edit—in Salesforce Classic, Lightning Experience, and mobile independently. You can also override the tab home page that displays when a user clicks a standard, custom, or external object tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p>Visualforce
                overrides also available in: <strong>Contact Manager</strong>,
                <strong>Group</strong>, and <strong>Professional</strong> Editions
              </p>
              <p style="margin-bottom:0;">Record
                types available in: <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91635e103">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91635e103 ">To override standard buttons and tab home pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91635e103 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91635e103 ">To reset button and tab home page overrides:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91635e103 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Button overrides are global. For example, if you override the New button on opportunities, your replacement action takes effect wherever that action is available, including:

- Opportunities home page
- Any opportunities related lists on other objects, such as accounts
- Create New dropdown list in the Salesforce Classic sidebar
- Any browser bookmarks for this Salesforce page

1. From the object management settings for the object you want to set an override for, go to Buttons, Links, and Actions.
2. Click **Edit** next to the button or tab home page you want to override.
3. For each experience—Salesforce Classic, Lightning Experience, or mobile—click the type of override you want associated with the action.
    
    You have a few options for overrides.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important Before you override a standard button with a Lightning component or Visualforce page, review implementation details in the respective developer guides.
    
    - **No override (use default)**—Use a custom override provided by an installed package. If there isn't one installed, the standard Salesforce behavior is used.
    - **Standard page**—This option is available only for subscribers who are overriding the actions on an installed custom object. If selected, the standard Salesforce behavior is used.
    - **Custom s-control**—Use the behavior from an s-control. This option isn’t supported for mobile.
        
        ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
        
        Important Visualforce pages supersede s-controls. Organizations that haven't previously used s-controls can’t create them. Existing s-controls are unaffected and can still be edited.
    - **Lightning component**—Use the behavior from a Lightning component. Supported only for the Edit, New, New Event, Tab, and View actions. This option isn’t supported for Salesforce Classic.
    - **Lightning page**—Use the behavior from the Lightning record page assigned as the org default for the object. This option is available only for the View action in Lightning Experience.
    - **Visualforce page**—Use the behavior from a Visualforce page.
    - **Use the Salesforce Classic override**—Inherits the behavior from the Salesforce Classic Override setting.
4. Select the name of the s-control, Lightning component, Lightning page, or Visualforce page you want to run when users click the button or tab.
    
    When overriding the New button with a Visualforce page, you can choose to skip the record type selection page. If you do, new records you create aren’t forwarded to the record type selection page. Salesforce assumes that your Visualforce page is already handling record types.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_important.png)
    
    Important When a Salesforce mobile app user clicks **New** to create a product, the user must select a record type even if the **Skip record type selection page** option is selected in Setup.
5. Save your changes

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note A standard button—New, Edit, View, Delete, and Clone—that is overridden with a Visualforce page doesn’t show up in the Salesforce mobile app unless the Visualforce page is enabled for Salesforce mobile apps. Overriding standard list and tab controls isn’t supported in mobile.

- **[Standard Action Overrides](https://help.salesforce.com/s/articleView?id=platform.standard_actions_overrides.htm&release=264.0.0&type=5)**  
    For standard actions, such as Delete, Edit, List, New, Tab, and View, you can provide a custom user interface for the action, called an action override. Use action overrides when your business model requires a more customized user experience than the Salesforce standard page provides.
- **[Considerations for Overriding Standard Buttons](https://help.salesforce.com/s/articleView?id=platform.links_override_considerations.htm&release=264.0.0&type=5)**  
    Before you override a standard button, review these considerations.
- **[Remove Overrides for Standard Buttons and Tab Home Pages](https://help.salesforce.com/s/articleView?id=platform.links_customize_override_remove.htm&release=264.0.0&type=5)**  
    Remove applied overrides for standard buttons and links in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.

#### See Also

- [Considerations for Overriding Standard Buttons](https://help.salesforce.com/s/articleView?id=platform.links_override_considerations.htm&release=264.0.0&type=5 "Before you override a standard button, review these considerations.")
- [Remove Overrides for Standard Buttons and Tab Home Pages](https://help.salesforce.com/s/articleView?id=platform.links_customize_override_remove.htm&release=264.0.0&type=5 "Remove applied overrides for standard buttons and links in Salesforce Classic, Lightning Experience, and the Salesforce mobile app.")
- [_Visualforce Developer Guide_: Overriding Buttons, Links, and Tabs with Visualforce](https://developer.salesforce.com/docs/atlas.en-us.pages.meta/pages/pages_controller_customize_override.htm)
- [_Lightning Aura Components Developer Guide_: Standard Actions and Overrides Basics](https://developer.salesforce.com/docs/atlas.en-us.lightning.meta/lightning/components_using_lex_s1_action_overrides_basics.htm)