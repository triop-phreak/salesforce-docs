---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ef875c18c4b1f0a00981b3c6b8bfd480957ea55dfc9ab1c992c71ea35e9320c
title: Select Who Can Work in Email Template Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_template_builder_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_template_builder_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7b7f7f837b5e09a2d07cdbf8cdb02eb8136a5f26604879260d29bdce03ca9b3
description: To let other users create templates with Email Template Builder, give them the Access Drag-and-Drop Content Builder permission. Any user that can send can insert email templates made with Email Template Builder into an email or list email.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Select Who Can Work in Email Template Builder

To let other users create templates with Email Template Builder, give them the Access Drag-and-Drop Content Builder permission. Any user that can send can insert email templates made with Email Template Builder into an email or list email.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience for email templates created in Email Template Builder and Email Content Builder</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Performance</strong>, and <strong>Developer</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Account Engagement Lightning App for all Account Engagement editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36025e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36025e81 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36025e81 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36025e81 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36025e81 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Create a permission set, and then select **System Permissions**.
3. Click **Edit**, choose the **Access Drag-and-Drop Content Builder** permission, and click **Save**.
4. If necessary, click **Manage Assignments** to assign the permission set to users.

#### See Also

- [Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_parent.htm&release=264.0.0&type=5 "The email template builder is a visual tool for creating rich, engaging email templates.")
- [Create and Edit Email Templates in Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_create.htm&release=264.0.0&type=5 "Use email templates to save time and standardize email sent by you or others in your organization.")
- [Use Email Template Builder Templates in Lightning Experience](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_lex.htm&release=264.0.0&type=5 "Anyone who can send an email can insert a public email template when composing an email.")
- [Considerations for Using Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_considerations.htm&release=264.0.0&type=5 "Before setting up Email Template Builder, review this information.")
- [Guidelines for Using Email Template Builder](https://help.salesforce.com/s/articleView?id=sales.email_template_builder_guidelines.htm&release=264.0.0&type=5 "Review these guidelines for using Email Template Builder.")
- [Enhanced Email for Account Engagement](https://help.salesforce.com/s/articleView?id=mktg.email_content_builder_parent.htm&type=5&language=en_US)