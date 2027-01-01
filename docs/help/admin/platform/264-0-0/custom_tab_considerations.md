---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47795b424284db1c487605e78aa3a2f8c63fb02dedbdd3d1b558fdd226553334
title: Custom Tab Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_tab_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_tab_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0bdb1da87db10f82d5f2e2761536a6b71cb36c5f6b3cd9fbc4fc1ea55cc262d1
description: When working with custom tabs, keep these considerations in mind.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Custom Tab Considerations

When working with custom tabs, keep these considerations in mind.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
            Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Custom Object Tabs and Web Tabs available in: <strong>Contact Manager</strong>, <strong>Group</strong>,
              <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions
            </p>
            <p>Visualforce Tabs available in: <strong>Contact Manager</strong>,
              <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions
            </p>
            <p style="margin-bottom:0;">Lightning Page Tabs available in: <strong>All</strong> Editions
              except <strong>Database.com</strong></p>
          </td>

        </tr>
      </tbody>
    </table>

- The custom tabs limit is a fixed number based on edition and can’t be increased. For more information, contact Salesforce.
- If you choose Default On or Default Off when setting custom object tab visibility, an option is added to the Create New dropdown list in the Salesforce Classic sidebar so that users with the Create permission can quickly create a record. For example, if the custom object displayed in the custom tab is named Expenses, an Expense option appears in this list.
- A custom object that’s associated with a custom tab is searchable by default, even if users don’t add the tab for display.
- A Web tab or custom link could display a blank page if the embedded site:
    
    - Has been set to deny the loading of its content in a frame.
    - Has been set to allow the loading of its content in a frame only if the same site is delivering the content.
    - Contains a mix of secure and unsecure content, and the user’s browser has been configured to block mixed active content.
    
    To resolve this issue, try these workarounds.
    - Set your custom link to either open in a new window or display in the existing window without the sidebar or header.
    - Move the URL from a Web tab into a custom link instead, and set the URL to either open in a new window or display in the existing window without the sidebar or header.
    - If the site you’re embedding has an HTTP prefix and mixed active content, try changing the prefix to HTTPS. If the embedded site has a valid security certificate and it hasn’t blocked itself from being displayed in frames, using HTTPS as the prefix allows the site to display.
- In Salesforce Classic, Lightning page tabs don’t display on the All Tabs page when you click ![tab plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/tab_plus_icon.png). Lightning page tabs also don’t appear in the Available Tabs list when you customize the tabs for your apps.
- In Salesforce Classic, the Default On and Default Off options for Lightning page tabs don’t work the same way as for other custom tabs. The Lightning page menu item appears for the selected profiles in Salesforce for Android and Salesforce for iOS whether you choose Default On or Default Off. Select the **Tab Hidden** option to hide the Lightning page for the selected profiles.
- If the Home page tab isn't visible for a user in Salesforce Classic or Lightning Experience even after the user profile's tab setting is set to Default On, disable the **Enhanced Profile User Interface** option in the User Management Settings. If the issue persists, enable the **Overwrite users' personal tab customizations** in the tab settings for the user profile.