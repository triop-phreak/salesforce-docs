---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9abda58900988cd8a271b03a3930ab16344554499b45d795347b44baf3d77835
title: Types of Classic Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_templates_classic_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_templates_classic_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ec28425e089095ec4169a81c06a58882939aa1f307375886a97fe9bb35328c5
description: "In Salesforce Classic, you can create four different types of email templates: text, HTML with Classic Letterhead, custom, and Visualforce. All of these email templates can include text, merge fields, and attached files."
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Types of Classic Email Templates

In Salesforce Classic, you can create four different types of email templates: text, HTML with Classic Letterhead, custom, and Visualforce. All of these email templates can include text, merge fields, and attached files.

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
            <p id="email_templates_classic_types__d1124e1103"><a name="email_templates_classic_types__d1124e1103"><!-- --></a>Mass email not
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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d71544e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">To create or change HTML email templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">Edit HTML Templates</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">To create or change Visualforce email templates:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">To create or change public email template folders:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d71544e77 ">Manage Public Classic Email Templates</td>

        </tr>
      </tbody>
    </table>

- Text - All users can create or change text email templates. See [Create Text Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_text_email_templates.htm&release=264.0.0&type=5 "You can create plain-text email templates to send to recipients who can’t read HTML email.").
- HTML with Classic Letterhead - Administrators and users with the “Edit HTML Templates” permission can create HTML email templates based on a letterhead. Letterheads define the look and feel of your HTML email templates. Your HTML email templates can inherit the logo, color, and text settings from a letterhead. See [Create HTML Classic Letterhead Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_html_email_templates.htm&release=264.0.0&type=5 "You can create HTML-based email templates using Classic letterhead. You can’t change the layout in an existing template, but you can update the Classic letterhead associated with the template. To create a letterhead email template, you must have at least one active Classic letterhead.").
- Custom HTML - Administrators and users with the “Edit HTML Templates” permission can create custom HTML email templates without using Classic Letterhead. You must know HTML or obtain the HTML code to insert in your email template. See [Create Custom HTML Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_custom_html_email_templates.htm&release=264.0.0&type=5 "You can create custom HTML email templates without using Classic Letterhead. If you don’t know HTML, you can paste HTML code into your template.").
- Visualforce - Administrators and developers can create templates using Visualforce. Visualforce email templates allow for advanced merging with a recipient's data, where the content of a template can contain information from multiple records. See [Create Visualforce Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_visualforce_email_templates.htm&release=264.0.0&type=5 "Use the Visualforce programming language to create targeted and personalized email content.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note Classic email templates used in the following features must be both public and active:

- Web-to-Lead
- Web-to-Case
- Email-to-Case or On-Demand Email-to-Case
- Assignment rules
- Escalation rules
- Auto-response rules