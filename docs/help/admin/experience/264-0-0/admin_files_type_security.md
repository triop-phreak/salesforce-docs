---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e486dd82f69292592d567d4dd04e71a8d6872475afcbe0702859ec3021ff5a78
title: Configure File Upload and Download Security Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/admin_files_type_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.admin_files_type_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2a72ffa2dc34c6b87df40330b1b116a84d9344436e83ed0471ae1c1e59509252
description: To provide more security, control the way some file types are handled during upload and download.
products:
  - Experiences
release: "264"
---
# Configure File Upload and Download Security Settings

To provide more security, control the way some file types are handled during upload and download.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7602e52">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7602e52 ">To configure file upload and download settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7602e52 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To manage file upload and download settings:

1. From Setup, enter File Upload and Download Security in the Quick Find box, then select **File Upload and Download Security**.
2. Click **Edit**.
3. To prevent users from uploading files that can pose a security risk, select Don't allow HTML uploads as attachments or document records.
    
    This setting blocks the upload of these MIME file types: .html, .htt, .mht, .svg, .swf, .thtml, and .xhtml.
    
    ![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_warning.png)
    
    Warning Keep the following in mind when selecting this option:
    
    - If your organization uses the partner portal to give your partner users access to Salesforce, we don't recommend enabling this setting. Enabling this setting prevents your organization from customizing the appearance of your partner portal.
    - HTML attachments are not permitted on solutions, regardless of whether this security setting is enabled. In addition, this setting does not affect attachments on email templates; HTML attachments on email templates are always permitted.
    - After this setting is enabled, previously-uploaded HTML documents and attachments are unaffected. However, when users attempt to view an HTML attachment or document, their browser first prompts them to open the file in the browser, save it to their computer, or cancel the action.
4. Set download behavior for each file type:
    1. **Download** (recommended): The file, regardless of file type, is always downloaded.
    2. **Execute in Browser**: The file, regardless of file type, is displayed and executed automatically when accessed in a browser or through an HTTP request.
    3. **Hybrid**: Salesforce Files are downloaded. Attachments and documents execute in the browser.
5. Click **Save**.