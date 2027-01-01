---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1511dda6f22b7e364e61d3ffc9d6579a387dd6e5b280e70f1c0578079de0a86
title: Tab Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/permissions_tab_settings_ref.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.permissions_tab_settings_ref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4577a8e1a2dbbd4ed01e54f1f0a0898ce4ca141633f1275a377cb022bdb7bc9f
description: Tab settings specify whether a tab is visible in its associated app. They also determine whether a tab appears in the All Tabs page in Salesforce Classic and whether objects appear in the Lightning Experience App Launcher and navigation menus. Tab settings labels in permission sets differ from the labels in profiles.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Tab Settings

Tab settings specify whether a tab is visible in its associated app. They also determine whether a tab appears in the All Tabs page in Salesforce Classic and whether objects appear in the Lightning Experience App Launcher and navigation menus. Tab settings labels in permission sets differ from the labels in profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Tab settings available in: <strong>All</strong> Editions except <strong>Database.com</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Permission sets available in: <strong>Essentials</strong>, <strong>Contact Manager</strong>, <strong>Professional</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Profiles available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Developer</strong>, and <strong>Database.com</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45184e126">Enabled Settings in Permission Sets</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45184e129">Enabled Setting in Profiles</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45184e132">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Enabled Settings in Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e126 ">
              <samp class="parmname">Available</samp>
            </td>

            <td data-label="Enabled Setting in Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e129 ">
              <samp class="parmname">Default Off</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e132 ">
              <p>The tab doesn’t appear in an app’s navigation bar, but it’s
                available in the App Launcher in Lightning Experience and on the All
                Tabs page in Salesforce Classic.</p>
              <p style="margin-bottom:0;">Individual users can customize
                their display to make the tab visible in any app.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enabled Settings in Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e126 "><samp class="parmname">Available</samp> and
              <samp class="parmname">Visible</samp>
            </td>

            <td data-label="Enabled Setting in Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e129 ">
              <samp class="parmname">Default On</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e132 ">
              <p>The tab appears in an app’s navigation bar. The tab is also
                available in the App Launcher in Lightning Experience and on the All
                Tabs page in Salesforce Classic.</p>
              <p style="margin-bottom:0;">Individual users can customize
                their display to hide the tab or make it visible in other
                apps.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Enabled Settings in Permission Sets" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e126 ">None</td>

            <td data-label="Enabled Setting in Profiles" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e129 ">
              <samp class="parmname">Tab Hidden</samp>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d45184e132 ">The tab isn’t available in the App Launcher or the All Tabs page,
              isn’t visible in any app navigation, and is excluded from API
              responses.</td>

          </tr>
        </tbody>
      </table>

If a user has another permission set or profile with enabled settings for the same tab, the most permissive setting applies. For example, let’s say permission set A has no settings enabled for the Accounts tab and permission set B enables the Available setting for the Accounts tab. If permission sets A and B are assigned to a user, the user sees the Accounts tab on the All Tabs page.

#### See Also

- [View and Edit Tab Settings in Permission Sets or Profiles](https://help.salesforce.com/s/articleView?id=platform.users_tab_visibility.htm&release=264.0.0&type=5 "Tab settings specify a tab’s availability in App Launcher or the All Tabs page and its default visibility in apps.")