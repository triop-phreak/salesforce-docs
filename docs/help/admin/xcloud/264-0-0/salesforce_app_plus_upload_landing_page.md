---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b9e243ff18714e3bf4b6a5783b73772a85c07f90b48f0c33f47cf680a8c5b42
title: Upload Your Landing Page Definition
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_app_plus_upload_landing_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_app_plus_upload_landing_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e8a1ec98dc6fe9748ff0664dc20bfe44b7052ac07d71135c5ad50ef0a68a1b9
description: After you have finished constructing your JSON file, upload it as a static resource to your org.
products:
  - Mobile App
  - Cross Cloud
release: "264"
---
# Upload Your Landing Page Definition

After you have finished constructing your JSON file, upload it as a static resource to your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Setup for Mobile Offline available in: Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2366e48">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2366e48 ">To use Mobile Offline</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2366e48 ">Mobile Offline for Salesforce Mobile App Plus</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enterStatic Resources in the Quick Find box, then select **Static Resources**.
2. Click **New**.
3. In the Name text box, enter landing\_page.
4. Next to the File text box, click **Browse** to navigate to a local copy of the resource that you want to upload.
5. Set the Cache Control. Enable Public Cache Control for faster load times. Public doesn’t mean unprotected; only users in your org are able to access your landing page definition file.
6. For the Landing Page to take effect, relaunch the application.