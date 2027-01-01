---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88a73ad264aa15a89a3b7ce9b6c7c91038e966484d2b7bc49e7ca840d02cb1aa
title: Create Visualforce Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/pages_tabs_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.pages_tabs_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 144c9e757ee2ea4428a18d337a0b6048fa04c3999c372c0b288c903c7335f78c
description: Build Visualforce tabs so that users can access Visualforce pages from within Salesforce.
products:
  - Salesforce Platform
release: "264"
---
# Create Visualforce Tabs

Build Visualforce tabs so that users can access Visualforce pages from within Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Contact Manager</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26657e82">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26657e82 ">To create Visualforce Tabs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26657e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Tabs in the Quick Find box, then select **Tabs**.
2. Click **New** in the Visualforce Tabs related list.
3. Select the Visualforce page to display in the custom tab.
4. Enter a label to display on the tab.
5. Click the Tab Style lookup icon to display the Tab Style Selector.
    
    If a tab style is already in use, a number enclosed in brackets \[\] appears next to the tab style name. Hover your mouse over the style name to view the tabs that use the style. Click Hide styles which are used on other tabs to filter this list.
6. Click a tab style to select the color scheme and icon for the custom tab. Optionally, click **Create your own style** on the Tab Style Selector dialog to create a custom tab style if your org has access to the Documents tab. To create your own tab style:
    1. Click the **Color** lookup icon to display the color selection dialog and click a color to select it.
    2. Click **Insert an Image**, select the document folder, and select the image you want to use.
        
        Alternatively, click **Search in Documents**, enter a search term, and click **Go!** to find a document file name that includes your search term. This dialog only lists files in document folders that are under 20 KB and have the Externally Available checkbox selected in the document property settings. If the document used for the icon is later deleted, Salesforce replaces it with a default multicolor block icon (![Default Block Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_code-264-0-0-production-enus/789bc523-706b-4ae4-8fe9-be6322e38b6b/extend_code/images/custom24.png)).
    3. Select a file and click **OK**. The New Custom Tab wizard reappears.
7. Optionally, choose a custom link to use as the introductory splash page when users initially click the tab.
8. Enter a description of the tab, if desired, and click **Next**.
9. Choose the user profiles for which the new custom tab will be available.
10. Specify the custom apps that should include the new tab.
11. Select **Append tab to users' existing personal customizations** to add the tab to your users’ customized display settings if they have customized their personal display.
12. Click **Save**.

#### See Also

- [Create Visualforce Pages](https://help.salesforce.com/s/articleView?id=platform.pages_creating.htm&release=264.0.0&type=5 "You can create Visualforce pages either by using Visualforce development mode, or by creating pages in Setup.")