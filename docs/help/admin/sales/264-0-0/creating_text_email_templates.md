---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ad99c9639e470c0a1e11a5cb6b35b957dccb349d253241ecb6ca5a6c4d8e323
title: Create Text Email Templates in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_text_email_templates.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_text_email_templates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc66c20033d2d3e4e338e9706c20afd388d99e1f4a20b413449f8daf196108f2
description: You can create plain-text email templates to send to recipients who can’t read HTML email.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Text Email Templates in Salesforce Classic

You can create plain-text email templates to send to recipients who can’t read HTML email.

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
              <p id="creating_text_email_templates__d1342e1103"><a name="creating_text_email_templates__d1342e1103"><!-- --></a>Mass email not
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d95882e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d95882e80 ">To create or change public email template
              folders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d95882e80 ">Manage Public Classic Email Templates</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you’re using a free org, such as a Developer org, you can have up to 500 email templates, of any kind, in that org.

1. Choose one of these options.
    - If you have permission to edit public templates, from Setup, enter Email Templates in the Quick Find box, then select **Classic Email Templates**.
    - If you don’t have permission to edit public templates, go to your personal settings. Enter Templates in the Quick Find box, then select **Email Templates** or **My Templates**—whichever one appears.
2. Click **New Template**, select the Text template type and click **Next**.
3. To make the template available to users, select the **Available For Use** checkbox.
4. Enter an email template name.
5. If necessary, change the Template Unique Name.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)
    
    Note This unique name refers to the component when you use the Lightning Platform API. In managed packages, this unique name prevents naming conflicts in package installations. This name can contain only underscores and alphanumeric characters, and must be unique in your org. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores. With the Template Unique Name field, you can change certain components’ names in a managed package and the changes are reflected in a subscriber’s organization.
6. Optionally, select a different character set.
7. Enter a description for the template to help better identify it. Both the template name and the description are for your internal use only.
8. Enter a subject and the body text for the email message.
9. Optionally, enter merge fields in the template subject and text body. When you send an email, these fields include the information from your records.
10. Save your changes.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip View a sample of the template populated with data from records that you select, and send a test email by clicking **Send Test and Verify Merge Fields**.

#### See Also

- [Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.admin_emailtemplates.htm&release=264.0.0&type=5 "Use email templates to increase productivity and ensure consistent messaging. Email templates with merge fields let you quickly send emails that include field data from Salesforce records.")
- [_Devleoper Blog:_ Understanding Salesforce Org Types](https://developer.salesforce.com/blogs/2024/05/choose-the-right-salesforce-org-for-the-right-job)