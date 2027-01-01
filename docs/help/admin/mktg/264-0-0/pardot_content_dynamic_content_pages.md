---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72401e79f0db684072e019a469d8cd8ad489210c0efa808d084765bbcc9fff23
title: Add Dynamic Content to Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_content_dynamic_content_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_content_dynamic_content_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0060903ae411cb79270685510a4a8b50ff44fc85c71f37afb522199139fff361
description: You can add dynamic content to your web page or to landing pages, forms, and layout templates that you create with Account Engagement. The CSS on your web page or layout template affects the embedded content.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add Dynamic Content to Pages

You can add dynamic content to your web page or to landing pages, forms, and layout templates that you create with Account Engagement. The CSS on your web page or layout template affects the embedded content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Account Engagement <strong>Plus</strong>, <strong>Advanced</strong>, and <strong>Premium</strong> Editions</span>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Available for an additional cost in: Account Engagement <strong>Growth</strong> Edition</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18433e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18433e81 ">To view the content’s embed code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18433e81 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note If your account uses Handlebars Merge Language (HML), insert dynamic content on landing pages and forms with the ![lightning bolt icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_dynamic_content_icon.png) in the asset’s editor. See [Use Dynamic Content in an Email](https://help.salesforce.com/s/articleView?id=mktg.pardot_content_dynamic_content_emails.htm&release=264.0.0&type=5 "To add variations of content for different people in a classic email, add dynamic content with merge fields.").

1. Open the dynamic content that you want to work with.
2. Click **View Embed Code**, and copy the code.
3. To place your content, paste the embed code in your page’s HTML source code.

You can also paste the embed the code in the source editor of these elements:

- Above or below form content
- Form’s thank-you content
- Landing page opening general content
- Layout template