---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83c03c32b1fe120b8d8b6fb696638be2bfec52d238e9b046f4494b18e04adbd1
title: Create a Custom Object Tab
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/creating_custom_object_tabs.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6137acdeb99af3d8e6ee109b2c7b34e64b6272356a583b4b673840426f3928c4
description: Give your users access to custom object data and records in an app. Custom object tabs are available only at the app level, not on subtab apps, and function like standard tabs.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Custom Object Tab

Give your users access to custom object data and records in an app. Custom object tabs are available only at the app level, not on subtab apps, and function like standard tabs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Custom Object Tabs and Web Tabs available in: <strong>Contact Manager</strong>,
              <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
              <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
            </p>
            <p>Visualforce Tabs available in:
              <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Lightning Page Tabs available in: all editions except
              <strong>Database.com</strong>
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d52549e108">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d52549e108 ">To create and edit custom tabs:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d52549e108 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

When you add a custom object tab to an app in Salesforce Classic, it appears as a tab. When you add a custom object tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher.

- From Setup, in the Quick Find box, enter Tabs, and then select **Tabs**.
- Click **New** in the Custom Object Tabs related list.
- Select the custom object to appear in the custom tab. If you haven’t created the custom object, click **create a new custom object now**.
    
    The label of the new tab is the same as the plural version of the custom object label.
- To show Tab Style Selector, click the Tab Style lookup icon.
    
    If a tab style is already in use, a number enclosed in brackets \[\] appears next to the tab style name. To view the tabs that use that style, hover over the style name. To filter this list, click **Hide styles which are used on other tabs**.
- To select the color scheme and icon for your custom tab, select a tab style.
    
    If your org has access to the Documents tab, click **Create your own style** on the Tab Style Selector dialog to create a custom tab style.
    
    - To access the color selection dialog, click the Color lookup icon and select a color.
    - Click **Insert an Image**, select the document folder, and select the image that you want to use.
        
        You can also click **Search in Documents**, enter a search term, and click **Go!** to find a document file name that includes your search term.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
        
        Note This dialog only lists files in document folders that are under 20 KB and have the Externally Available checkbox selected in the document property settings. If the document used for the icon is later deleted, Salesforce replaces it with a default multicolor block icon (![colored block](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/custom24.png)).
    - Select a file, and click **OK**. The New Custom Tab wizard reappears.
- You have the option to choose a custom link to use as the introductory splash page when users initially click the tab.
- Enter a description of the tab, if desired, and click **Next**.
- Choose the user profiles that you want to have access to the new custom tab.
    
    For Professional Edition users and Salesforce Platform One license users, tab visibility is set to Default On.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note A custom object is searchable with or without a custom tab. Go to [Search Manager](https://help.salesforce.com/s/articleView?id=ai.search_find_objects_fields.htm&type=5&language=en_US) to make your custom object searchable in your org.
- Specify the custom apps that you want to include in the new tCRMab.
- To add the tab to your users’ customized display settings if they’ve customized their personal display, select **Append tab to users' existing personal customizations**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note When this option isn’t selected, you can still see the tab in the users’ customized display settings in Lightning Experience, but it’s not visible in Salesforce Classic.
- Save the tab.
    
    Depending on the visibility settings you selected, you see the tab right away.
    
    ![New tab view.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/ui_nav_custom_tab_result.png)

#### See Also

- [Custom Tabs](https://help.salesforce.com/s/articleView?id=platform.custom_tab_overview.htm&release=264.0.0&type=5 "Custom tabs let you display custom object data or other web content in Salesforce. When you add a custom tab to an app in Salesforce Classic, it appears as a tab. When you add a custom tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher.")
- [Make Search Faster](https://help.salesforce.com/s/articleView?id=ai.search_index_considerations.htm&type=5&language=en_US)