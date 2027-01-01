---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1a4a95966d7421da21072299577cacc301ae3d18e83dabd2cf16f9e5ab79baf
title: Language-Aware Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_prop.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_prop.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3c9b5e1776bdafc5b7420ae4bf1418500f3bde8c5229c2b9a9b22a3bcc1e50d8
description: Several properties in the Properties pane are language aware, meaning they can store different values for each language.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Language-Aware Properties

Several properties in the Properties pane are language aware, meaning they can store different values for each language.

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
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

If you don't specify language-specific properties for a page or page element, the property values of the default languages are used instead.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:13.621262458471762%">
          <col style="width:21.594684385382063%">
          <col style="width:64.78405315614619%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219294e82">Property</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219294e85">Applies To</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d219294e88">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname">Alternative Text</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Image</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">Used by screen reader users or as a substitute if the browser
              can't display the image. It can also help with search engine
              optimization (SEO).</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname" id="siteforce_languages_prop__siteforceNoTranslate"><a name="siteforce_languages_prop__siteforceNoTranslate"><!-- --></a>Do Not
                Translate</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">
              <ul>
                <li>Content Block</li>

                <li>Custom Code</li>

                <li>Data Element</li>

                <li>Form</li>

                <li>Input Fields</li>

                <li>Image</li>

                <li>Language Selector</li>

                <li>Page</li>

              </ul>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">
              <p>
                <span id="siteforce_languages_prop__siteforceNoTranslate1"><a name="siteforce_languages_prop__siteforceNoTranslate1"><!-- --></a>Prevents the item's content from
                  being translated. When selected, the globe icon (<span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_langglobe.png" alt="Blue language globe"></span>) is removed from language-aware properties, indicating that
                  they no longer support language-specific content.</span>
              </p>
              <p style="margin-bottom:0;" id="siteforce_languages_prop__siteforceNoTranslate2"><a name="siteforce_languages_prop__siteforceNoTranslate2"><!-- --></a>If you add language-specific content
                and subsequently enable this property, your language-specific
                content is simply hidden. If you disable the property again, the
                content reappears.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname" id="siteforce_languages_prop__siteforceHomeURL"><a name="siteforce_languages_prop__siteforceHomeURL"><!-- --></a>Home Page URL</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Language Selector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">
              <span id="siteforce_languages_prop__siteforceHomeURL1"><a name="siteforce_languages_prop__siteforceHomeURL1"><!-- --></a>Redirects site visitors to a different
                page when they choose a language. The URL is the same for all
                languages.</span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname">Image Asset</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Image</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">
              <p>Lets you specify the image to display for the selected
                language.</p>
              <p style="margin-bottom:0;">For example, with English (US) selected in the
                Site.com Studio language selector, select the English version of
                an imported image. Then, to enter a French version of the same
                image, select French in the language selector and select the
                French image.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname" id="siteforce_languages_prop__siteforceLabel"><a name="siteforce_languages_prop__siteforceLabel"><!-- --></a>Label</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Language Selector</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">
              <p>
                <span id="siteforce_languages_prop__siteforceLabel1"><a name="siteforce_languages_prop__siteforceLabel1"><!-- --></a>The label that appears beside the
                  Language Selector page element when it's added to a page.
                  “Change Site Language” is the default text.</span>
              </p>
              <p style="margin-bottom:0;" id="siteforce_languages_prop__siteforceLabel2"><a name="siteforce_languages_prop__siteforceLabel2"><!-- --></a>The text is translatable, so you can either
                choose a language in the Site.com Studio language selector and
                update the text for each language, or export all site content
                for translation.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname">Navigation Name</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">The page name that appears in a navigation menu.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname">Title</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">The title that appears in the title bar of browser
              windows.</td>

          </tr>
          <tr class="">
            <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e82 ">
              <samp class="parmname">Visible in Live Site</samp>
            </td>

            <td data-label="Applies To" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e85 ">Page</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d219294e88 ">
              <p>If you add a menu to your site, controls whether the page appears
                in the menu for the selected language. Additionally, the page is no
                longer accessible via its language-specific URL.</p>
              <p style="margin-bottom:0;">If <samp class="parmname">Do
                  Not Translate</samp> is also enabled, the status of
                <samp class="parmname">Visible in Live Site</samp> applies to all
                languages.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Edit Language Content on the Page](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_editing.htm&release=264.0.0&type=5 "The Site.com Studio language selector lets you switch between languages as you edit content on each page. Contributors, designers, and site administrators can each add language-specific content to a page using the language selector.")
- [About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.")