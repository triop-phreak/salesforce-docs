---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b27f80b8b3d4d596160d02a302fe088bb18185afe9565e8211856faa5f9bba85
title: Create Enhanced Letterheads in Lightning Experience
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enhanced_letterheads_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enhanced_letterheads_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c139872b5764f0a67985de64346f9174609b30c2a82e2baa9f0f69b45a74af3
description: Create an enhanced letterhead that you can use with a Lightning email template.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Enhanced Letterheads in Lightning Experience

Create an enhanced letterhead that you can use with a Lightning email template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d151720e77">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151720e77 ">To create enhanced letterheads</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151720e77 ">Modify All Data</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d151720e77 ">To update enhanced letterheads</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d151720e77 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

Keep these things in mind as you design and create enhanced letterheads.

- The Email Template Builder doesn’t support enhanced letterheads.
- Enhanced letterheads are public by default. Any standard user who has access to Lightning email templates can add an enhanced letterhead to their template from the template record home.
- You can share a Lightning email template with an associated enhanced letterhead with a portal user. When the portal user inserts the template into an email, the user can see, but not edit, the enhanced letterhead content.
- Letterheads don’t show in emails when viewed in Outlook desktop versions. Only the template content shows.
- Salesforce-hosted URLs (Documents tab, Salesforce Files, and ContentDocument) may not render for recipients who use Outlook desktop versions or for external recipients. For maximum compatibility, use externally hosted image URLs.
- The compose window preview may not accurately reflect the final email appearance.

1. From the App Launcher open **Enhanced Letterheads**.
2. Click **New**.
3. Name the enhanced letterhead.
4. Add content to the header, footer, or both.
    
    Click the **Merge** icon and use the merge picker to insert merge fields. Only global merge fields are available. Users with a Communities license can also use Sender’s Brand merge fields.
    
    To add HTML code, click the **Source** icon.
    
    To add graphics, click the **Images** icon. Copying and pasting images isn’t supported.
5. Save your changes.

To use the enhanced letterhead, associate it with a Lightning email template that uses the Handlebars Merge Language.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can edit the header and footer in the Cases email composer.