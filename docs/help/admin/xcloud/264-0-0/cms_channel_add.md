---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 35b19bed3719aa6b41cb3563fdf2285415781178563f9d6c46bb260bc8cf5dd5
title: Add or Remove a Channel from a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_channel_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2726b95a0c11c9cb439aa911d050f7bc0da81621d50218a547a4cc6550a4f48
description: CMS channels deliver content from a CMS workspace to an audience. Content published in a CMS workspace is available to all the channels added to the workspace. To control where your content is available, you can add and remove channels.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Add or Remove a Channel from a CMS Workspace

CMS channels deliver content from a CMS workspace to an audience. Content published in a CMS workspace is available to all the channels added to the workspace. To control where your content is available, you can add and remove channels.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12500e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12500e69 ">To create a channel in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12500e69 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create CMS Workspaces and Channels</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12500e69 ">To add or remove channels in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12500e69 ">
              <p>A CMS workspace contributor role of content admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;">if adding
                Experience Cloud site channels, Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

## Add a Channel to a CMS Workspace

To make the content in a CMS workspace available to your audience, add a CMS channel to the workspace. The steps for adding channels to a CMS workspace are different from adding channels to an enhanced CMS workspace.

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. On the Digital Experiences Home tab, find the workspace in the All CMS Workspaces list.
3. To add a channel to a CMS workspace, complete these steps.
    1. Open the workspace, and click **Channels**.
    2. Click **Add Channel**.
    3. Select or create a channel. To save your changes, click **Add**.
        
        You receive an email when your workspace’s channels are updated.
4. To add a channel to an enhanced CMS workspace, complete these steps.
    
    Enhanced CMS workspaces support public and restricted CMS channels, enhanced LWR sites, and Aura sites.
    
    1. Open the enhanced workspace.
    2. Click **![Workspace Settings Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png)**, and select **Channels**.
    3. Click **Manage Channels**.
    4. Select or create a channel, and save your changes.
        
        You receive an email when your workspace’s channels are updated.

## Remove a Channel from an Enhanced CMS Workspace

You can remove enhanced LWR site channels, Aura site channels, and public or restricted channels from enhanced CMS workspaces. Before you can remove an enhanced LWR site channel from your workspace, open the site in Experience Builder, and remove any CMS content from the site.

1. Open your enhanced CMS workspace.
2. Click ![Workspace Settings Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png), and select **Channels**.
3. Click **Manage Channels**.
4. To select a channel to remove, click ![Check mark Button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_channels_remove.png).
5. Save your changes.
    
    You receive an email when your workspace’s channels are updated.

#### See Also

- [Display Salesforce CMS Content in Your LWR Site](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_cms_content.htm&language=en_US)