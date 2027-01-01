---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 15d0b83bca2afec2fe7ff890085d064d9690d3bac4879f9bbdf30b743320cc34
title: Create and Manage a CMS Workspace
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_cmsworkspace-create.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_cmsworkspace-create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 662ca3ed2651cd8b339bf28594185aa244b5dfd61ac5061f87b7e1156ef3aafd
description: Get started in the Digital Experiences app with a CMS workspace or an enhanced CMS workspace. Use the guided setup process to name your CMS workspace, add channels, and set the default language. After creating a workspace, you can change its name and description details to clarify its use and make it easier to find. When you no longer need an enhanced workspace, you can delete it.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Create and Manage a CMS Workspace

Get started in the Digital Experiences app with a CMS workspace or an enhanced CMS workspace. Use the guided setup process to name your CMS workspace, add channels, and set the default language. After creating a workspace, you can change its name and description details to clarify its use and make it easier to find. When you no longer need an enhanced workspace, you can delete it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3524e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">To create a workspace in the Digital Experiences app:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">
              <p>Modify All Data </p>
              <p>OR</p>
              <p style="margin-bottom:0;">Create CMS Workspaces and Channels</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">To delete an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">A CMS workspace contributor role of content admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">To manage workspace details, content, contributors, languages, folders, and
              channels in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">
              <p>A CMS workspace contributor role of content admin </p>
              <p>AND</p>
              <p style="margin-bottom:0;">if adding
                Experience Cloud site channels, Create and Set Up Experiences</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">To share or unshare an enhanced CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3524e75 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
        </tbody>
      </table>

As of Winter ’25, any new workspace that you create is enhanced by default. Before you can create a CMS workspace, enable a new setting. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Salesforce CMS**. Enable **Create both CMS workspaces and enhanced CMS workspaces**.

Whether you’re creating a CMS workspace or an enhanced CMS workspace, the Salesforce CMS setup process guides you step by step.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)

Note When you create an enhanced CMS workspace, you must enter an API name. You can add an API name only when you create a new enhanced CMS workspace, and you can’t change the API name after you create the workspace. If your enhanced CMS workspace was created before Summer ’24, you can’t add or edit the API name.

You can create up to 2,000 CMS workspaces in a Salesforce org.

#### See Also

- [Use Content from External Providers in Enhanced CMS Workspaces](https://help.salesforce.com/s/articleView?id=xcloud.cms_content_external.htm&release=264.0.0&type=5 "Connect your external content provider or digital asset management (DAM) system to Salesforce CMS to streamline content creation in enhanced CMS workspaces.")
- [Manage Trusted URLs](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&language=en_US)

## Create a CMS Workspace

1. In Lightning Experience, from the App Launcher, open the Digital Experiences app.
2. From the Digital Experiences Home tab, click **Create a CMS Workspace** or **Add Workspace**.
3. If the preference Create both CMS workspaces and enhanced CMS workspaces is enabled, select **CMS Workspace** or **Enhanced CMS Workspace**.
4. Add an existing channel, or create one for the workspace, and click **Next**. Or, to add channels later, click **Skip**.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_tip.png)
    
    Tip To create an enhanced LWR site channel in the Digital Experiences app, see the LWR Sites for Experience Cloud guide. Then add the site channel to the enhanced CMS workspace.
5. Select the default language, and then click **Finish**. You can’t change the default language later, but you can add other languages to the workspace.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/images/icon_note.png)
    
    Note If you plan to add CMS content to an Experience Builder site, it’s important that the site and the CMS workspace have the same default language so that the content appears properly. If the default languages are different, translate the content in your CMS workspace to your default site language, and then add the translated content to your site.

## Edit CMS Workspace Details

1. Open the workspace.
2. To edit details for a CMS workspace, click **Edit**.
3. To edit details for an enhanced CMS workspace, click the settings menu **![Workspace Settings Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png)**, and then select **Workspace Details**.
4. Edit the name or description.
5. Save your changes.

## Delete an Enhanced CMS Workspace

Deleting a workspace deletes all of its content and settings. Any active workflows, publication schedules, and content imports or exports will be canceled and deleted. You can’t undo this action. Before you can delete an enhanced CMS workspace,

- [Remove all channels from the workspace.](https://help.salesforce.com/s/articleView?id=xcloud.cms_channel_add.htm&release=264.0.0&type=5 "You can remove enhanced LWR site channels, Aura site channels, and public or restricted channels from enhanced CMS workspaces. Before you can remove an enhanced LWR site channel from your workspace, open the site in Experience Builder, and remove any CMS content from the site.")
- Unshare the workspace. Go to the [workspace sharing settings](https://help.salesforce.com/s/articleView?id=xcloud.cms_cmsworkspace-edit.htm&release=264.0.0&type=5 "Save time and space when you share content across enhanced CMS workspaces, and reuse content between workspaces without duplicating records. Work with content shared from a source workspace to a target workspace in the Shared with Workspaces folder. After workspaces are shared, you can make copies of a shared content record and save it to a folder in a target enhanced CMS workspace.") and move all workspaces to the Unshared column.

1. Open the enhanced CMS workspace.
2. Click the settings menu **![Workspace Settings Menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png)**, then select **Delete Workspace**.
3. Confirm that you want to delete the workspace.
    
    You receive an email when the workspace is deleted.