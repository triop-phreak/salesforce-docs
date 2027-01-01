---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1731d3a7fb98ce389561d5dbfd69a2a44b046474fa26289c8c4d0ecb848ad5a9
title: Create a Multilingual Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_create_site.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_create_site.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ca7fe475ac6e3df83552dd706c953a3f5d864461b2b870284270a79d6dc70265
description: Creating a multilingual site is a multistep process. It involves defining the languages you want your site to support, adding translated content for each language, and letting your site visitors choose their preferred language.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Multilingual Site

Creating a multilingual site is a multistep process. It involves defining the languages you want your site to support, adding translated content for each language, and letting your site visitors choose their preferred language.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d140876e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140876e75 ">To add and manage language options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140876e75 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the user detail
                page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role assigned at the site
                level</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d140876e75 ">To edit language content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d140876e75 "><samp class="parmname">Site.com Publisher User</samp> or <samp class="parmname">Contributor
                User</samp> field enabled on the user detail page and any role assigned at the
              site level</td>

          </tr>
        </tbody>
      </table>

1. Set the default site language. It's important that you set a default language before you add translated content to your site.
2. Add languages to the site.
3. Set options for each language, such as the display language and fallback language.
4. Add content for each site language using one of these steps.
    - Edit the page content for each language directly.
    - Export the content for translation and then import the translated content.
5. Add a Language Selector page element to your site pages, so authenticated site users can choose their preferred language.
6. If you have a self-service community built on the Customer Service template, add the Language Selector component to your community pages. This component lets guest users (users who aren't logged in) choose their preferred language.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip After you add language-specific content to your site, you can share a separate preview URL for each language. Switch to the desired language in the Site.com Studio language selector and click **View Anonymous Preview**. Then copy the link to send it to your reviewers.

#### See Also

- [Multilingual Sites Overview](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_overview.htm&release=264.0.0&type=5 "Site.com Studio lets you to create different language versions of your site. And because all languages are maintained within the site, you don't need to create and manage a separate site for each language.")
- [About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.")