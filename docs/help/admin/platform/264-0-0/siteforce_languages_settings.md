---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8cd2c6ba36ea46e3bbaeed82881cd2aabc84c6da130d73c0114246468b49165
title: Setting Language Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1eec8fe8d5d3ff3990ce194f5a1506b805ff44a36a2374005e68b70ca3a1d3bc
description: After you add site languages in the Languages view, you can define separate settings for each one.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Setting Language Options

After you add site languages in the Languages view, you can define separate settings for each one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>,
                and <strong>Unlimited</strong> Editions</p>
              <p style="margin-bottom:0;">Available (with limitations) in:
                <strong>Developer</strong> Edition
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d157477e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157477e74 ">To add and manage language options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157477e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Click **Site Configuration** | **Languages** on the Overview tab.
2. Select a language in Site Languages.
3. Update the options in Language Settings:
    
     
    | Option | Description |
    | --- | --- |
    | Active on Live Site | If you add a language selector element on your active site, this checkbox controls whether the language shows in the drop-down list. Use the property to hide a language until you're ready to release the associated content to your site visitors. |
    | Fallback Language | The fallback language displays when there's no content available for the currently selected language. For example, if a site visitor chooses Japanese from the language selector, but there is no content for that page in Japanese, content in the fallback language is displayed instead. |
    | Display Label | You can define the display label for each language. It appears in any language selectors you add to your site, and in the Site.com Studio language selector. |

#### See Also

- [Adding Languages](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_add.htm&release=264.0.0&type=5 "Add the languages you want your site to support.")
- [Setting the Default Language](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_default.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages.")