---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d1baf1a70a175aea2391e1407294dbada5ccc69b528c894a48ee28a270a4403
title: Regenerate a File Preview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_admin_files_regenerate_preview.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_admin_files_regenerate_preview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0a0860d1a45b446a756874558580bbda4a6065d182027eb832bb582f0a88d21
description: If a file preview is of poor quality, you can try to regenerate the preview. Available for Salesforce Files and CRM content documents that can be previewed.
products:
  - Experiences
release: "264"
---
# Regenerate a File Preview

If a file preview is of poor quality, you can try to regenerate the preview. Available for Salesforce Files and CRM content documents that can be previewed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29126e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29126e82 ">To regenerate a preview:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29126e82 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

When you regenerate a preview, the new preview request is added to a queue and the existing preview is deleted. During this time, users won’t see a file preview.

With very large files, only the first 500 pages will render in the preview.

File previews aren’t available for files larger than 25 MB, unknown file types, password-protected files, and copy-protected PDFs. For files that you can’t preview, the Preview option isn’t available on feeds or list views, and files appear as generic file type icons in the feed.

1. From Setup, enter Regenerate Previews in the Quick Find box, then select **Regenerate Previews**.
2. Specify either the Content Document ID or the Content Version ID. When you specify a Content Document ID but don’t specify a the Version Number, the latest version is used.
    
    To find the Content Document ID, click View File Details from the file menu on Files Home or from the file preview. From the file detail page, the Content Document ID displays in the file URL following the ContentDocument/ section.
    
    ![Content Document ID in file URL](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/file_preview_docID.png)

To see whether the preview regenerated successfully, navigate to the file detail page.