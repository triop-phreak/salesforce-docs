---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8148c8c9afd0b0a782d906f8c518ec8949d135535564f3b440e7e7e2e76ff549
title: Create Classic Letterheads for Email Templates
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/creating_letterheads.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.creating_letterheads.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e239eea29d31bf6d5b8027743564a04653a981d13a0e25aa2a12818c5b940525
description: Create Classic letterheads as the basis for a consistent look for your HTML email templates. Make letterheads available organization-wide so other users can use them in their email templates.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Create Classic Letterheads for Email Templates

Create Classic letterheads as the basis for a consistent look for your HTML email templates. Make letterheads available organization-wide so other users can use them in their email templates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions, except <strong>Personal</strong></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d177802e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d177802e66 ">To create or change letterheads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d177802e66 ">Manage Letterheads</td>

          </tr>
        </tbody>
      </table>

A letterhead consists of properties and details. The properties are only visible inside your organization and help users identify a letterhead. The details are applied to an email when using that letterhead. Use the same wizard to set both the properties and the details.

To create an HTML email template that contains the settings in your letterhead, see [Create HTML Classic Letterhead Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_html_email_templates.htm&release=264.0.0&type=5 "You can create HTML-based email templates using Classic letterhead. You can’t change the layout in an existing template, but you can update the Classic letterhead associated with the template. To create a letterhead email template, you must have at least one active Classic letterhead.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_tip.png)

Tip Before you get started, upload the logo image to the Documents tab in Salesforce Classic. Mark the document as an Externally Available Image so it’s visible to non-Salesforce users in the email. For more information, see [Upload and Replace Items on the Documents Tab](https://help.salesforce.com/s/articleView?id=experience.docs_upload.htm&type=5&language=en_US) in Salesforce Help.

1. From Setup, enter Classic Letterheads in the Quick Find box, then select **Classic Letterheads**.
2. Click **Next** if an introductory page appears.
3. Click **New Letterhead**.
    - To view a letterhead, select the name from the list.
    - To edit a letterhead, click the name from the list and select one of the edit options: **Edit Properties** or **Edit Letterhead**.
    - To delete a letterhead, click **Del** next to the name. You can’t delete a letterhead that’s in use by any HTML email templates.
4. Specify letterhead properties.
    1. Check **Available For Use** if you want users to be able to use the new letterhead immediately.
    2. Enter a Letterhead Label. The label is used to refer to the letterhead on user interface pages.
    3. If necessary, change the Letterhead Unique Name. This name is used to refer to the component when using the Lightning Platform API. In managed packages, this unique name prevents naming conflicts on package installations. A developer can change certain components’ names in a managed package and the changes are reflected in a subscriber’s organization. This name can contain only underscores and alphanumeric characters, and must be unique. It must begin with a letter, not include spaces, not end with an underscore, and not contain two consecutive underscores.
    4. Enter a description for this letterhead. The name and description fields are for internal use only, to describe the letterhead to other users.
    5. Save your changes. The letterhead detail page appears.
5. Set the attributes for the letterhead.
    1. Click **Edit Background Color**, and enter a color for the background of your letterhead. Click the color picker button to select a color.
    2. Click **Edit Header Properties**, and select the color, alignment, and height for the top section of the letterhead.
    3. Click **Select Logo** to include an image of your company logo in the top or bottom section of the letterhead.
        
        To select an image, select a folder, and click the document name to attach the document. Alternatively, click **Search in Documents**, and enter the file name to search for documents by name.
    4. Click **Edit Top Line**, and enter a color and height for a horizontal line to include beneath the header. Click the color picker button to choose a color.
    5. Click **Edit Body Colors**, and enter the background color for the main body of your letterhead.
    6. Click **Edit Middle Line**, and enter a color and height for the middle border in your letterhead. Click the color picker button to select a color.
    7. Click **Edit Footer Properties**, and select a color, alignment, and height for the bottom section of the letterhead.
    8. Click **Edit Bottom Line**, and select a color and height of a bottom horizontal line. Click the color picker button to select a color.
6. Optionally, preview the letterhead, which opens it in a separate browser window.
7. Save the letterhead.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_note.png)

Note You can’t create HTML Classic Letterhead email templates in Lightning Experience. However, existing Classic Letterhead email templates can be used in Lightning Experience.

#### See Also

- [Create Custom HTML Email Templates in Salesforce Classic](https://help.salesforce.com/s/articleView?id=sales.creating_custom_html_email_templates.htm&release=264.0.0&type=5 "You can create custom HTML email templates without using Classic Letterhead. If you don’t know HTML, you can paste HTML code into your template.")