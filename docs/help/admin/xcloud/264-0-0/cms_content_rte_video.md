---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7b033cfc758afc8fd40e608ec318947f5b2363e4846db137608339e6a43eae72
title: Add Videos to Content from the Rich Text Editor
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_rte_video.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_rte_video.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7e1927e2c1d554f4bee5605b62a8918a74341ac72bd87976b424d608dd98380
description: Embed video in rich text fields to enliven your content with product reviews, promotional videos, instructional walk-throughs, and more.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Add Videos to Content from the Rich Text Editor

Embed video in rich text fields to enliven your content with product reviews, promotional videos, instructional walk-throughs, and more.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2499e71">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">To create, edit, or clone content:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">Any CMS workspace contributor role</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">To publish or unpublish content:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">A CMS workspace contributor role of content admin or content manager</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">To tag or untag content:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2499e71 ">
            <p>View Content Taxonomy</p>
            <p>AND</p>
            <p style="margin-bottom:0;">any CMS workspace contributor role</p>
          </td>

        </tr>
      </tbody>
    </table>

Video domains must be configured with https and hosted on an approved site.

## Approved video hosting domains:

- scormanywhere.secure.force.com
- scormanywhere.secure.force.com
- youtube.com
- youtube-nocookie.com
- youtube.ca
- youtube.jp
- youtube.com.br
- youtube.co.uk
- youtube.nl
- youtube.pl
- youtube.es
- youtube.ie
- youtube.fr
- player.vimeo.com
- play.vidyard.com
- players.brightcove.net bcove.video
- player.cloudinary.com
- fast.wistia.net
- i1.adis.ws
- s1.adis.ws

To add video from the rich text editor:

1. In the RTE toolbar, click ![Video icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_content_video_icon.png) to add a video.
2. Enter the URL of the video on your hosting domain.
3. Adjust width and height of your video, if needed.
4. Click **Save**.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_tip.png)

Tip

- If your video doesn’t show in the editor, add the URL link to the [Cross-Origin Resource Sharing (CORS) allowed programs list](https://help.salesforce.com/articleView?id=extend_code_cors.htm&type=5&language=en_US) so Salesforce can access the link and show the video.
- To set up your video to play automatically, replace watch with embed in the video URL. Type autoplay=1 and mute=1 in the URL to give your users a better video experience.
    
    ![Embed video in URL for autoplay](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_video_rte_embed.png)
    
    ![Set autoplay and mute to 1 in video URL for autoplay](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_video_rte_autoplay.png)