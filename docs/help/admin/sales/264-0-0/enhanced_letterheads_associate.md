---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09fab20fb423e7e0eaa5f46370a5c7e173eac19f4b0cd5ebdfe4049b4e9290b4
title: Associate Enhanced Letterheads with Email Templates in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enhanced_letterheads_associate.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enhanced_letterheads_associate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab85b5afcfe1eb58b6961fca030e81b245448a0d82806ee6190bb1585d26cd65
description: Generate more informative, consistent email templates with enhanced letterheads. Use enhanced letterheads with Lightning email templates that use the Handlebars Merge Language.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Associate Enhanced Letterheads with Email Templates in Lightning Experience

Generate more informative, consistent email templates with enhanced letterheads. Use enhanced letterheads with Lightning email templates that use the Handlebars Merge Language.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36518e78">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36518e78 ">To create email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36518e78 ">Send email</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36518e78 ">To update email templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36518e78 ">Modify All Data OR template ownership</td>

          </tr>
        </tbody>
      </table>

Keep these key things in mind when associating letterheads and images in email templates.

- The Email Template Builder doesn’t support enhanced letterheads.
- You must have created at least one enhanced letterhead.
- You can add or remove an enhanced letterhead from any email template you can edit.
- You can associate Classic letterheads with Classic email templates only.
- Letterheads don’t show in emails when viewed in Outlook desktop versions. Only the template content shows.
- Salesforce-hosted URLs (Documents tab, Salesforce Files, and ContentDocument) may not render for recipients who use Outlook desktop versions or for external recipients. For maximum compatibility, use externally hosted image URLs.

1. On the Email Templates page, create a template or edit an existing template.
2. From the Enhanced Letterhead menu, select a letterhead.
    
    If your template uses the Salesforce Merge Language, you get an error. Convert the template to use the Handlebars Merge Language and try again.
3. Click **Save**.

Now when you use the Lightning email template, the information from the enhanced letterhead also appears. In the email and list email composer, the letterhead header and footer aren’t editable. You can only edit he email body. In the email composer for cases, or when using Gmail or Outlook, the letterhead header and footer are editable.

To preview a template and letterhead together, insert the template into the email composer or list email composer.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note If you associate an enhanced letterhead with an email template with no Related To specified, and then use that template to send email through Gmail or Outlook, the letterhead isn’t inserted.

#### See Also

- [Convert a Lightning Email Template from SML to HML](https://help.salesforce.com/s/articleView?id=sales.email_template_convert_from_sml_to_hml.htm&release=264.0.0&type=5 "Take advantage of the Handlebars Merge Language (HML), which is more flexible than the Salesforce Merge Language (SML), by converting existing Lightning email templates.")