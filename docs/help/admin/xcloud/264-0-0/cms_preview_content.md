---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7950e095665e556abd462e7b5be74dc590eb2d316a7f91a06dbd7cd8110d981
title: Preview Salesforce CMS Content on Your Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_preview_content.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_preview_content.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a50246f48c625a7197aa1cec869fbdfee6300aeae7ce2799a0c03efb164475c9
description: See how your CMS content looks on your Aura, LWR, or enhanced LWR site on a desktop or mobile device. You can preview image, document, news, or custom content types in any status on site channels connected to the CMS workspace.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Preview Salesforce CMS Content on Your Site

See how your CMS content looks on your Aura, LWR, or enhanced LWR site on a desktop or mobile device. You can preview image, document, news, or custom content types in any status on site channels connected to the CMS workspace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1726e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">To create a workspace in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create CMS Workspaces and Channels</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">To delete an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">A CMS workspace contributor role of content admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">To manage workspace details, content, contributors, languages, folders, and
              channels in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">
              <p>A CMS workspace contributor role of content admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;">if adding
                Experience Cloud site channels, Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">To share or unshare an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1726e69 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that your site is set up for CMS content. In a CMS workspace, a content admin must add the site as a channel. Then, from the Pages menu in Experience Builder, create a CMS Content page for the content type that you want to preview. For users to preview content, the admin must add them as site contributors.

For users to preview content in an enhanced CMS workspace as a guest user, the site must be enabled for public access.

Previewing content in a CMS workspace is different from previewing content in an enhanced CMS workspace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note You can’t preview content on Experience Cloud sites made from these templates.

- Salesforce Tabs + Visualforce
- Help Center
- Customer Account Portal

In enhanced CMS workspaces, you can preview content only on enhanced LWR sites.

1. Open the Digital Experiences app from the App Launcher in Lightning Experience.
2. In the workspace, click the content title.
3. On the content details page:
    
    - In a CMS workspace, choose the content version that you want to preview, and click **Preview** to open a separate preview tab.
    - In an enhanced CMS workspace, click **Preview** to open the preview window.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)
    
    Note
    
    If your content references an image that has an external URL, add the domain of the hosted image to your trusted URL list in Setup. Otherwise, the preview doesn’t appear correctly.
4. To see the content in a different view mode, such as desktop or mobile, select an option in the Preview Device menu.
5. To view the content in a different site that’s connected to the workspace, select the site in the Channel menu.
6. In an enhanced CMS workspace, to view the content as a guest user or an authenticated user, select an option in the Preview As menu.

#### See Also

- [CMS Channels](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_overview.htm&release=264.0.0&type=5 "CMS channels deliver published content from your CMS workspaces to an audience. Create a CMS channel, and then associate that channel with a CMS workspace. Channels can correspond to publishing endpoints such as a website or email message. Or create custom endpoint integration with third-party sites by using Salesforce headless APIs.")
- [Page Properties and Types in Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_builder_page_prop.htm&language=en_US)
- [Add Contributors to an Experience Builder Site](https://help.salesforce.com/s/articleView?id=experience.networks_access_control_contributors.htm&type=5&language=en_US)
- [Control Public Access to Your Experience Builder Sites](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&type=5&language=en_US)
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US)