---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64f4fdfac1682cfe146d2c6d0499ed0605e8816bd92b65efb6d51c260e1b9dc5
title: Import Translated Content
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_multilingual_import.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_import.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65162ff0a139cd2c67cbf406a6c882381a401051f421872f1186c755f1e955b3
description: After your translation service has completed the translations, import the translated .xml file into your Experience Builder site.
products:
  - Experiences
release: "264"
---
# Import Translated Content

After your translation service has completed the translations, import the translated .xml file into your Experience Builder site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Experience Builder sites accessed through Lightning Experience, Salesforce Classic, and mobile devices, and is available in <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d78726e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d78726e67 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d78726e67 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Don't update your site’s default content until after you import the translated content. The translated file contains the original default content and the translated content. When you import the translated file, the import overwrites any changes that you made to the default content while the content was with your translation service.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note If you exported your site content for translation before Winter ’22, you can’t import the resulting translated file. To ensure a successful import, export your site content again and translate it in this more recent .xml file.

1. In Experience Builder, click **![Settings](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_settings.png)** | **Languages**.
2. Click **Import Translation**.
3. Browse to the file or drag it onto the window.
    
    For files under 1 MB, a message tells you whether the content was imported successfully. For files over 1 MB, you receive an email when the import process finishes.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_warning.png)

Warning Import overwrites the current translation values in your site. Before you import an .xml file, ensure that the file matches the expected format and is well formed.

After you import the translated content, test your pages to make sure that content displays correctly. Use the language selector to view each page in a supported language.

#### See Also

- [Export Language Content](https://help.salesforce.com/s/articleView?id=experience.community_builder_multilingual_export.htm&release=264.0.0&type=5 "Export and prepare Experience Builder site content as one or multiple .xml files. Prepare the files for translation by creating nodes for specific languages. Then send the file to your translation service.")