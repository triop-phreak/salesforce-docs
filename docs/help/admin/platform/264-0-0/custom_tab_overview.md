---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9484ab0d47f61b79f425e4fb2fc3575bcd39d251ee5364fd7839b9e90c4ed98c
title: Custom Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_tab_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_tab_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1d8def362bcea9d7d82129d8d5955abeadd79342b7a16ff59bccf45e95b65e24
description: Custom tabs let you display custom object data or other web content in Salesforce. When you add a custom tab to an app in Salesforce Classic, it appears as a tab. When you add a custom tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Tabs

Custom tabs let you display custom object data or other web content in Salesforce. When you add a custom tab to an app in Salesforce Classic, it appears as a tab. When you add a custom tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher.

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
            <p style="margin-bottom:0;">Lightning Page Tabs available in: <strong>All</strong> Editions except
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d158404e114">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d158404e114 ">To create and edit custom tabs:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d158404e114 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Custom tabs show custom object data or other web content embedded in the app. You can create any of these types of custom tabs.

- Custom Object Tabs: Custom object tabs (available only at an app level and not on subtab apps) show the data of your custom object. Custom object tabs look and function just like standard tabs.
- Web Tabs: Custom web tabs show any external web-based application or web page. You can design web tabs to include the sidebar or span the page without the sidebar.
- Visualforce Tabs: Visualforce tabs show data from a Visualforce page. Visualforce tabs look and function just like standard tabs.
- Lightning Component Tabs: Lightning component tabs make Lightning components available in the Salesforce mobile apps and in Lightning Experience. Lightning components aren’t supported in Salesforce Classic.
- Lightning Page Tabs: Lightning page tabs let you add Lightning app pages to the Salesforce mobile app and Lightning Experience navigation bars.
    
    In Salesforce Classic, Lightning page tabs don’t appear on the All Tabs page when you click ![tab plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/tab_plus_icon.png). Lightning page tabs also don’t appear in the Available Tabs list when you customize the tabs for your apps.

Subtab apps support only web tabs and Visualforce tabs.

Delegated administrators who can manage specified custom objects can also create and customize tabs for those custom objects.

In Lightning Experience, Lightning page tabs, Visualforce tabs, and Lightning component tabs have a fixed, friendly URL structure of /lightning/n/customTabDevName.

#### See Also

- [Create Custom Apps for Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_create.htm&release=264.0.0&type=5 "Create custom apps to give your Salesforce Classic users access to everything they need all in one place.")
- [Subtab Apps in Salesforce Classic](https://help.salesforce.com/s/articleView?id=platform.apps_classic_subtab_overview.htm&release=264.0.0&type=5 "An app is a group of tabs that work as a unit to provide application functionality. Similarly, a subtab app is a collection of tabs that appears on the Chatter profile page. A subtab app can include both default and custom tabs.")