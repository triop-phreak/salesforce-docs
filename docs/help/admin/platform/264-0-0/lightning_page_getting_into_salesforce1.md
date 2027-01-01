---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5e3d1b0ba3b56c5ea3d0932919f10b96c97cc61322e09fdd342491aec2b4339
title: Activate Lightning App Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_page_getting_into_salesforce1.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_page_getting_into_salesforce1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8327ff637fd373410fa7a5decb298930b63af23f82b71d6ebfc42bfe8c61e13e
description: To make your custom app page available to users, you must activate it. You can also rename the Lightning page tab, adjust its visibility, and set its position in the navigation list. The Lightning App Builder’s activation feature makes this process easy.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Activate Lightning App Pages

To make your custom app page available to users, you must activate it. You can also rename the Lightning page tab, adjust its visibility, and set its position in the navigation list. The Lightning App Builder’s activation feature makes this process easy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d97179e103">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d97179e103 ">To create and save Lightning pages in the Lightning App
              Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d97179e103 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. To open your app page, from Setup, enter Lightning App Builder in the Quick Find box, select **Lightning App Builder**, and then click **Edit** next to the page.
2. In the Lightning App Builder, click **Activation**.
3. Update the activation properties, if necessary.
    - Change the page’s custom tab label. By default, the label that you give the Lightning page is used as the label for its custom tab.
    - Change the custom tab’s icon. The icon that you select here is used as the icon for the page in the mobile app and in Lightning Experience.
    - Adjust the app page custom tab’s visibility.
        
        If you select **System Administrators only**, the tab is set to Default On for System Administrators. For all other users, it’s set to Default Off and doesn’t show up in the navigation of the apps it has been assigned to, but users can see the tab in the App Launcher in Lightning Experience and on the All Tabs page in Salesforce Classic.
        
        If you select **Active for all users**, the tab is set to Default On for all users. It appears in the visible tabs for its associated app, in the App Launcher in Lightning Experience, and on the All Tabs page in Salesforce Classic.
4. Add the page to one or more Lightning apps.
    
    Adding your app page to Lightning Experience makes it available to users viewing the app on the desktop and in the Salesforce mobile app.
5. Set the page’s position in the Salesforce “Mobile Only” app navigation.
    
    The first item that you put in the mobile navigation list becomes your users’ landing page.
6. Click **Activate**.

Your Lightning page is now ready for your mobile and Lightning Experience users.

To enable your users to personalize the app with their favorite tabs, create a Lightning App in the App Manager. They can then use the tabs in the Salesforce mobile app.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip You can give your app page a custom icon image by editing the style of the page’s custom tab in Setup.

#### See Also

- [Create Lightning Page Tabs](https://help.salesforce.com/s/articleView?id=platform.creating_flexipage_tabs.htm&release=264.0.0&type=5 "Before you can include a Lightning app page in the Salesforce mobile app or in a Lightning app, you must create a custom tab for it.")
- [Tab Settings](https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&type=5&language=en_US)