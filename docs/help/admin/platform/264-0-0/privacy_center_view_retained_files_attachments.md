---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 85b8e579fb473a56168dc274cdfbfcf815f9db313516b004093c133382fc28ec
title: View Files and Attachments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/privacy_center_view_retained_files_attachments.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.privacy_center_view_retained_files_attachments.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8aa5996fb163fd274b771a953805d9625c045d645813ac685dbe6cd83154e494
description: View files and attachments in your Privacy Center retention store by adding a component to the associated record page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# View Files and Attachments

View files and attachments in your Privacy Center retention store by adding a component to the associated record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Requires the Privacy Center license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d206616e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d206616e68 ">To access the Retained Files component:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d206616e68 ">Manage Files or Attachments Download from Data Store, Manage Privacy Center
              Policies</td>

          </tr>
        </tbody>
      </table>

To browse retained files and attachments for a given record, add the Retained Files component to the record page.

1. From the record page, click the gear icon, and then click **Edit Page**.
2. Drag and drop the **Retained Files** component onto the page canvas.
3. In the Variant field, make sure that **Privacy Center** is selected.
4. Optionally, select **Load files automatically** if you want files to load by default when you open the record page.
5. Save your work and exit the page editor.
    
    The Retained Files component is now available on the record home page.
6. To download a file from the Retained Files component, click the dropdown arrow, and then click **View File**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Because certain special characters aren’t supported, the downloaded file name can sometimes be modified.