---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e3137fd85b87740924eaa8e5e4c3f31f2ef5d721acea6283720d874174b3b43
title: Clone Email Templates in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/admin_clone_emailtemplates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.admin_clone_emailtemplates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 822329d5632fc04609fa8d9f044a62d6d215a7bc895f00bce438f598ecc63c18
description: Cloning, or copying, an email template lets you use an existing email template as the basis for another template.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Clone Email Templates in Salesforce Classic

Cloning, or copying, an email template lets you use an existing email template as the basis for another template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>All</strong> Editions</p>
              <p id="admin_clone_emailtemplates__d1558e1103"><a name="admin_clone_emailtemplates__d1558e1103"><!-- --></a>Mass email not
                available in: <strong>Personal</strong>, <strong>Contact Manager</strong>, and <strong>Group</strong> Editions
              </p>
              <p style="margin-bottom:0;">HTML and Visualforce email templates not available in: <strong>Personal</strong>
                Edition</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120627e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">To create or change HTML email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">Edit HTML Templates</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">To create or change Visualforce email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">To create or change public email template folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120627e80 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you’re using a free org, such as a Developer org, you can have up to 500 email templates, of any kind, in that org.

Cloning an email template involves saving an existing email template with a new name.

1. Choose one of these options.
    - If you have permission to edit public templates, from Setup, enter Email Templates in the Quick Find box, then select **Classic Email Templates**.
    - If you don’t have permission to edit public templates, go to your personal settings. Enter Templates in the Quick Find box, then select **Email Templates** or **My Templates**—whichever one appears.
2. Click the name of an email template in the list.
3. Click **Clone**.
4. Choose a folder in which to store the template.
5. To make the template available for use, select the **Available For Use** checkbox.
6. Enter an email template name.
7. Enter a description for the template. Both the template name and the description are for your internal use only.
8. Click **Save**.