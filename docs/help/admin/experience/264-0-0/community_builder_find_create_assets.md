---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 930d2078c6db854c63d811134e1d9e1fac1000afa10faf57b9702c1a481f28b1
title: Find and Create Asset Files in Experience Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_find_create_assets.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_find_create_assets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f73b7cb4b85f6805e10f2a18f25b1ba44ca144d70458a17b81a93aac200e9ede
description: Upload and select images for your header, logo, rich content editor, and custom components using the file selector in Experience Builder. After they're uploaded, files are converted to packageable asset files and stored in your org asset library for easy reference and retrieval.
products:
  - Experiences
release: "264"
---
# Find and Create Asset Files in Experience Builder

Upload and select images for your header, logo, rich content editor, and custom components using the file selector in Experience Builder. After they're uploaded, files are converted to packageable asset files and stored in your org asset library for easy reference and retrieval.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d83308e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="community_builder_find_create_assets__cb_perm_row">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences</li>

                <li>OR</li>

                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">To edit or delete asset files or to add asset files to the Asset Library by
              default in Experience Builder or Salesforce CMS:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d83308e70 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Salesforce admins and community managers have access to the Asset Library by default. Standard users who are members of the Asset Library can edit and delete asset files they own. Only admins can edit and delete asset files they don’t own. To allow standard users to upload content in Experience Builder, make sure they are members of the Asset Library.

1. From Experience Builder, open the Theme panel and select **Images**. Click an image icon (1) to open the unified file selector.
    
    ![Upload images to Experience Builder](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_create_assets_1.png)
    
    The file selector displays only image files, so you don’t have to wade through all your files to find your logo or header image. If the image file you want is already an asset file, it’s in the asset library, which is clearly marked by the Org Asset Library badge. Asset files for your Salesforce org and all your sites are stored in the Org Asset Library, so you don’t need to maintain copies in different places.
2. Select an existing file or click Upload Image to add a new one.
    
    ![File selector with org asset library](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_file_selector.png)
    
    When you add an image to your site for the first time, an asset file is automatically created and stored in the Org Asset Library. Admins have full access to the Org Asset Library and can search for, tag, and subscribe to asset files.

To provide library access to users, add them as members of the library with the appropriate permissions. Users without these permissions don’t see the Org Asset Library. The Org Asset Library is available in all new orgs, and is automatically activated in existing orgs.

If public access is enabled in Experience Builder at the page or site level, the **Let guest users view asset files and CMS content available to the site** preference is enabled in **Administration** | **Preferences**. This preference remains enabled as long as any page has public access enabled. If you upload images for use on site login pages, be sure that this preference is enabled.

#### See Also

- [Asset Files](https://help.salesforce.com/s/articleView?id=experience.admin_files_asset_files.htm&type=5&language=en_US)