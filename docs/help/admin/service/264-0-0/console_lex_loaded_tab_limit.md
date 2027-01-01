---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f4b5fa41f3a17a5aaa33cf7dd61e35f310875f1ace21b3c1dd688b29f6be377
title: Limit the Maximum Number of Loaded Lightning Console Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/console_lex_loaded_tab_limit.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.console_lex_loaded_tab_limit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 95d784dc65a616165e974aec984cdd923ae34cec89f723feba19fc0a98c0bf4c
description: To set the maximum number of loaded console tabs in a session, enable the Loaded Console Tab Limit feature.
products:
  - Salesforce Platform
  - Service Cloud
  - Sales Cloud
release: "264"
---
# Limit the Maximum Number of Loaded Lightning Console Tabs

To set the maximum number of loaded console tabs in a session, enable the Loaded Console Tab Limit feature.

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
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">Lightning console
                apps are available for an extra cost to users with Salesforce Platform user licenses for
                certain products. Some restrictions apply. For pricing details, contact your Salesforce
                account executive. </p>
            </td>

          </tr>
        </tbody>
      </table>

To improve memory usage and the scalability of console sessions, set the maximum number of loaded console tabs. Open tabs that exceed the limit stay open, but they only reload their content when you click them.

When this feature is enabled, it doesn’t unload your currently open console tab.

Recently opened tabs aren’t unloaded for a 30-second period, even if you exceeded your loaded tab limit. After that period, if you activate a tab or open a new tab, your background tabs are unloaded. Tabs are unloaded in the order of least recently used until your loaded tab limit is met.

Tabs for pages with unsaved changes also aren’t unloaded. In console, these tabs have an asterisk (\*) at the end of the tab title. To customize how unsaved changes are handled in Lightning Experience, use the [Unsaved Changes API](https://developer.salesforce.com/docs/component-library/bundle/lightning:unsavedChanges/documentation).

When enabled, this feature doesn’t unload tabs that use pinned region templates. For information on pinned region templates, see [Salesforce Help: Customize Lightning Pages for Lightning Console Apps](https://help.salesforce.com/s/articleView?id=service.console_lex_custom_pages.htm&type=5&language=en_US).

Setting the loaded tab limit to 0 and then clicking Save disables the loaded console tab limit.

1. From Setup, in the Quick Find box, enter Loaded Console Tab Limit, and then select **Loaded Console Tab Limit**.
2. To enable the feature, click the toggle, and then enter a positive integer value in the Maximum Number of Loaded Console Tabs field.
3. Save your changes to apply them.