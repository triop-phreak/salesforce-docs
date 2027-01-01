---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 91b93efbc5a5b53ce1ad8d67f0f4801833d9ebf3f48f1e4fcf69c68dad24ea9e
title: Rich Content Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/community_builder_rich_text_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.community_builder_rich_text_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fbec649575e57ad2f51efea115811546dc2500706fc648e76403c38564e49a0
description: The Rich Content Editor component lets you add formatted custom text to your Aura site pages, along with images and videos.
products:
  - Experiences
release: "264"
---
# Rich Content Editor

The Rich Content Editor component lets you add formatted custom text to your Aura site pages, along with images and videos.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96391e79">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96391e79 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96391e79 ">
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

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_tip.png)

Tip If you prefer to create and edit content in HTML, use the HTML Editor component instead.

1. In Experience Builder, drag the Rich Content Editor component from the Components panel onto the page.
    
    ![Rich Content Editor in Components panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_rich_text.png)
2. Add and format text (1), and add links (2), images (3), or YouTube or Vimeo videos (4) directly in the editor.
    
    ![Rich Content Editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/communities/images/community_builder_rich_text_editor.png)
    
    When you add an image to your site for the first time, an asset file is automatically created and stored in the Org Asset Library.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)
    
    Note If public access is enabled in Experience Builder at the page or site level, the **Let guest users view asset files and CMS content available to the site** preference is enabled in **Administration** | **Preferences**. This preference remains enabled as long as any page has public access enabled. If you upload images for use on site login pages, be sure that this preference is enabled.
3. Optionally, to add alt text to an image in the Rich Content Editor component, right-click the image when the component is in edit mode. Select **Add Alt Text**, enter your text, and click **Add**.

#### See Also

- [Find and Create Asset Files in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_find_create_assets.htm&release=264.0.0&type=5 "Upload and select images for your header, logo, rich content editor, and custom components using the file selector in Experience Builder. After they're uploaded, files are converted to packageable asset files and stored in your org asset library for easy reference and retrieval.")
- [HTML Editor](https://help.salesforce.com/s/articleView?id=experience.rss_html_editor.htm&release=264.0.0&type=5 "The HTML Editor component lets you create and edit custom content in HTML.")