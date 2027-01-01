---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94ed6a7f413a369c82daa429f6c3866c765213d132485eab8037a33e32df9c4e
title: Manage Export and Import Content and Translation Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_content_manage_jobs.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_content_manage_jobs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ae7d1f4d360df0a70990ae93b961ea1fc809fe912d32b77f39f471938b000ef
description: Export and import statuses are visible to multiple users of your enhanced CMS workspace from the Job Statuses tab.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Manage Export and Import Content and Translation Details

Export and import statuses are visible to multiple users of your enhanced CMS workspace from the Job Statuses tab.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11122e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11122e66 ">To export and import content in a CMS workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11122e66 ">A CMS workspace contributor role of content admin or content manager</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11122e66 ">To export and import content with taxonomy tags in an enhanced CMS
              workspace:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11122e66 ">
              <p>A CMS workspace contributor role of content admin or content
                manager</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Content Taxonomy</p>
            </td>

          </tr>
        </tbody>
      </table>

Multiple content admins and content managers can see who initiated an export and import, and when. They can also download files for exported content, details about export and import status, and success and error output. The Job Statuses tab captures content and translation export and import statuses. In non-enhanced CMS workspaces, single users receive error, success, and detail logs through a link in an email.

1. From the enhanced CMS workspace settings menu, click **![Workspace Settings Menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_workspace_settings.png)** (1), and then click **Job Statuses** (2).
    
    ![Enhanced CMS workspace settings menu with Job Statuses option selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_export_import_menu.png)
2. To sort the Export & Import status information by type, from the dropdown, select **Content Export & Import** or **Translation Export & Import**. To see all job statuses at one time, including export, import, and deletion jobs, select **All Jobs**.
    
    ![Job Statuses status page with sort options selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-communities_managed_content-264-0-0-production-enus/54493e19-2bd4-400b-bbaf-99e53566ca11/communities_managed_content/images/cms_export_import_page.png)
3. To access the detailed files, click a Job ID for an export or import and download the available files.