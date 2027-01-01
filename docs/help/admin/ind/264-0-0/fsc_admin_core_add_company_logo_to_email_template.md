---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9c523b8d0e89b929714030775f5800f409ff2b3e6f53314538e752e3ce623aa
title: Add Your Company Logo to an Email Template for Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_company_logo_to_email_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_company_logo_to_email_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8746f95ed2fbe6ed12f0d3d490253c2a140dd10582181fd54378fa7bd54bf88
description: Add your company logo to Salesforce Classic documents and incorporate the logo into an email template. You can later use the email template with retail banking service processes for customer interactions.
products:
  - Financial Services
release: "264"
---
# Add Your Company Logo to an Email Template for Retail Banking Service Process

Add your company logo to Salesforce Classic documents and incorporate the logo into an email template. You can later use the email template with retail banking service processes for customer interactions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76632e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">To view the Documents tab and documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">Read on documents</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">To upload documents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">Create on documents</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">To edit email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76632e69 ">
              <p>For public email templates: Modify All Data, Manage Public Lightning Email Templates
                permission, or template ownership</p>
              <p>For email templates in an Enhanced folder: Modify All
                data, Edit access to the folder, or template ownership</p>
              <p style="margin-bottom:0;">For private email templates:
                Modify All Data or template ownership</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Upload your company logo to the Documents tab.
    1. Click your profile name, and select **Switch to Salesforce Classic**.
    2. Go to the Documents tab.
        
        If you don’t see the Documents tab in the menu bar, click + and select it from the list.
    3. Under Recent Documents, click **New**.
    4. Enter a document name, select **Externally Available Image**, and select the folder where you want to store the image file.
    5. Select **Choose File**, go to the image folder, and import the file.
    6. Save your changes.
2. Copy the image address.
    1. On the Documents tab, click the image file that you uploaded.
    2. Right-click the image, and select **Copy Image Address**.
3. To use an email address for customer interactions, add an organization-wide email address.
    
    See [Set Up Organization-Wide Email Addresses](https://help.salesforce.com/s/articleView?id=sales.emailadmin_manage_orgwide_email_addresses.htm&type=5&language=en_US).