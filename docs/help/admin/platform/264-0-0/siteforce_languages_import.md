---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b65b4d79add64e782ba7e13b516d9e33e276bedb2bd3f0b0bcc8a31c9c40b077
title: Importing Translated Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_languages_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87befb4a8a5663272ab2963e0226a81644a6df31a2b84cdb6e50e3079a55954d
description: You can import a translated .xml file back into your site after your translation service has completed the translations.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Importing Translated Content

You can import a translated .xml file back into your site after your translation service has completed the translations.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d62152e74">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d62152e74 ">To add and manage language options:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d62152e74 ">
              <p><samp class="parmname">Site.com Publisher User</samp> field enabled on the
                user detail page</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Site administrator or designer role
                assigned at the site level</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In the Languages view on the Overview tab, click **![Down arrow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/siteforce_icon_langexport.png)** | **Import Translated Content**.
2. Browse to the location of the translated .xml file.
3. Select the file and click **Open**.
4. Decide whether to overwrite the current site content.
5. Click **Import**.
    
    A message appears to indicate whether the content was imported successfully, unless the file is over 1 MB. In that case, you'll receive an email when the import process finishes.

After you import the translated content, test your pages to make sure the content displays correctly. For each page, use the Site.com Studio language selector to view the page in each supported language.

#### See Also

- [Exporting Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_export.htm&release=264.0.0&type=5 "Export one or more site languages as an .xml file that you can send to your translation service.")
- [About Editing Language Content](https://help.salesforce.com/s/articleView?id=platform.siteforce_languages_picker.htm&release=264.0.0&type=5 "The default language is the language in which your site initially displays. By default, it's set to English (US), and it serves as the starting point when you add new languages. So for example, if you build your site and then add French as a site language, the French version initially contains English (US) content until you replace it with French-specific content.")