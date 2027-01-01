---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b2675d4c3b3dbea49f26ab57d25c9d98ccd57b72a5026bd2ea6c92ed3eb35c4
title: Defer Loading Inactive Lightning Console Workspace Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_defer_loading_inactive_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_defer_loading_inactive_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9792f1ce95d144e4c1871a1801b6d231cceb77684d503338d40224fad9fe9d0b
description: The “Defer loading inactive console workspace pages” setting improves performance by minimizing extra page loads. For example, if this setting is enabled and you use a navigation rule to open a workspace page, then the page doesn’t load until the user navigates to that page. This setting is enabled by default.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Defer Loading Inactive Lightning Console Workspace Pages

The “Defer loading inactive console workspace pages” setting improves performance by minimizing extra page loads. For example, if this setting is enabled and you use a navigation rule to open a workspace page, then the page doesn’t load until the user navigates to that page. This setting is enabled by default.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions
              </p>
              <p style="margin-bottom:0;">Lightning
                console apps are available for an extra cost to users with Salesforce Platform user
                licenses for certain products. Some restrictions apply. For pricing details, contact your
                Salesforce account executive.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4438e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4438e86 ">To enable or disable this setting:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4438e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-console-264-0-0-production-enus/659d1a89-d54e-4e55-a699-2b99d5090a8e/images/icon_note.png)

Note

Regardless of whether the setting is enabled or disabled, content in [pinned regions](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&release=264.0.0&type=5 "Use the Lightning App Builder to create custom Lightning pages to ensure that your console users always have the records they need in a layout that works best for them.") is always considered active and loads immediately.

This setting can cause customizations that rely on immediately loading a workspace page, such as a timer that starts when a page opens, to function improperly. Before you turn off this setting, consider refactoring your code by using the [Lighting Console API](https://developer.salesforce.com/docs/atlas.en-us.api_console.meta/api_console/sforce_api_console_lex_getting_started.htm) so that the functionality isn’t dependent on the page immediately loading. Turning off the setting can have a negative effect on console performance.

To turn off this setting, from Setup, in the Quick Find box, enter Console Settings, and select **Console Workspace Page Loading Preference**. Then turn off **Defer loading inactive console workspace pages**.

#### See Also

- [Limit the Maximum Number of Loaded Lightning Console Tabs](https://help.salesforce.com/s/articleView?id=service.console_lex_loaded_tab_limit.htm&release=264.0.0&type=5 "To set the maximum number of loaded console tabs in a session, enable the Loaded Console Tab Limit feature.")