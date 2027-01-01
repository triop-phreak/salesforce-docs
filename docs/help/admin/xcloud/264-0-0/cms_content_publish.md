---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f902236293016656060a62a344f36d5c92053dbe0931e966c873aebab6e0f1f0
title: Publish Content to CMS Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_publish.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_publish.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2273b84e167cacad9c1cc23e1ddf41239ad124faf75fc4cff570bc747a2210f0
description: In CMS workspaces, publishing a content item makes it immediately available for use in all channels added to the workspace including site channels. If you publish a new version of content that's live, the existing live content is replaced with the new version. You can publish content immediately or schedule a later publication date.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Publish Content to CMS Channels

In CMS workspaces, publishing a content item makes it immediately available for use in all channels added to the workspace including site channels. If you publish a new version of content that's live, the existing live content is replaced with the new version. You can publish content immediately or schedule a later publication date.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11357e70">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">To create, edit, or clone content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">Any CMS workspace contributor role</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">To tag or untag content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11357e70 ">
              <p>View Content Taxonomy</p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
        </tbody>
      </table>

Publishing content in a CMS workspace differs from publishing content in an enhanced CMS workspace. In a CMS workspace, when you publish content, you publish all its translations. In an enhanced CMS workspace, when you publish a translated content variant, the primary content in the default language publishes at the same time.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. To publish content in a CMS workspace, follow these steps.
    
    1. Open the CMS workspace.
    2. To open the detail page, click the content title.
    3. To publish the content immediately, click **Publish** and **Publish** again.
    4. To publish the content later, click **Schedule Publish**, select a date and time, and click **Create**.
    
    If the content references another content item, such as a banner image, the referenced content is also published.
3. To publish content in an enhanced CMS workspace, follow these steps.
    1. Open the enhanced CMS workspace.
    2. To open the content detail page, click the content title. Or to open the content editor, click **![down arrow image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_down_arrow.png)**, and then select **Edit** from the row-level actions.
    3. Click **Publish**.
    4. Select any translated variants and referenced content, and click **Next**.
        
        Referenced content items don't appear in the published parent content until they're also published.
    5. To publish the content immediately, click **Publish Now**.
    6. To publish the content later, select **Schedule Publish**, and enter a date and time.
    7. Optional: To make the content available to channels temporarily, select **Schedule Unpublish**, and enter a date and time.
    8. Click **Schedule**.