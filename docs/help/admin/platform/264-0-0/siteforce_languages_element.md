---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a6a32ac5d60c1ed79269bcf439ebd02b657c6f82dcea05f0bc0a111e3334afb
title: Adding a Language Selector Page Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_element.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_element.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcb77b489a16c830ed89cd7d3cbe26bd044bf66af9b6eaa4458c37b4e44e9704
description: The language selector lets your site visitors choose their preferred language when viewing a site.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Adding a Language Selector Page Element

The language selector lets your site visitors choose their preferred language when viewing a site.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d192532e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e74 ">To add and manage language options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

After you add languages to your site, you need to let site visitors select their preferred language from the list of languages you defined in the Languages view.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip To save time, add the language selector to your site's page templates.

When the page is open:

1. Drag a **Language Selector** from the Page Elements pane onto the page.
    
    Site visitors will see a Change Site Language drop-down list when they visit the page.
2. Set properties for the language selector:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192532e145">Property</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d192532e148">Description</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e145 ">
                  <samp class="parmname">Do Not Translate</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e148 ">Select this checkbox if you want the text in the Label
                  field to remain the same for all languages.</td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e145 ">
                  <samp class="parmname">Label</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e148 ">
                  <p>The label that appears beside the Language Selector page
                    element when it's added to a page. “Change Site
                    Language” is the default text.</p>
                  <p style="margin-bottom:0;">The text is
                    translatable, so you can either choose a language in the
                    Site.com Studio language selector and update the text
                    for each language, or export all site content for
                    translation.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e145 ">
                  <samp class="parmname">Home Page URL</samp>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d192532e148 ">Redirects site visitors to a different page when they
                  choose a language. The URL is the same for all
                  languages.</td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Language-Aware Properties](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_prop.htm&release=264.0.0&type=5 "Several properties in the Properties pane are language aware, meaning they can store different values for each language.")