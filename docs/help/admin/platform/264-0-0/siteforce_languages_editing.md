---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 037a66fa74857af7752e7a057b4f2f79d838d5bc2440fa9f359f113075a736a5
title: Edit Language Content on the Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_editing.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_editing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16a2f2daf68ec8eadd74a8f1e497f2528b3dfd6024f7feb65a2257a815e604c7
description: The Site.com Studio language selector lets you switch between languages as you edit content on each page. Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Edit Language Content on the Page

The Site.com Studio language selector lets you switch between languages as you edit content on each page. Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.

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
              <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
                <strong>Unlimited</strong> Editions
              </p>
              <p style="margin-bottom:0;">Available (with limitations) in: <strong>Developer</strong>
                Edition</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d186386e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186386e74 ">To add and manage language options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186386e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the user detail
                page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role assigned at the site
                level</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d186386e74 ">To edit language content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d186386e74 "><samp class="parmname">Site.com Publisher User</samp> or <samp class="parmname">Contributor
                User</samp> field enabled on the user detail page and any role assigned at the
              site level</td>

          </tr>
        </tbody>
      </table>

When the page is open:

1. Select a language in the Site.com Studio language selector (the Change Site Language dropdown list on the toolbar).
2. Edit the page content.
    
    If you're viewing a content block in a specific language:
    
    - A warning icon (![Warning triangle](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_yellowtriangle.png)) indicates that the text that has not yet been replaced.
    - A globe icon (![Blue language globe](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_langglobe.png)) indicates that the content has been replaced.
3. Optionally, update the language-aware properties as required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Site.com Studio does not validate languages as you enter content. Take care to add the correct content for the selected language.

To revert translated content, right-click the content block and select **Revert Translation**. Text reverts to the fallback language, if specified, or else to the default site language.

#### See Also

- [About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.")