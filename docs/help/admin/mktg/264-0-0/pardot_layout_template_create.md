---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6461ed0b3c782868baeff7d332b4a32d8e5c39e042f235250deb437ddd856289
title: Create Layout Templates for Forms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_layout_template_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_layout_template_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2efabda3a03e8686acf9be3ad5764ede70438aeb0a7e98d391fa162b0f9243c
description: Layout templates are used to format landing pages, forms, and site search results. Layout templates do not support server-side scripting languages.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Layout Templates for Forms

Layout templates are used to format landing pages, forms, and site search results. Layout templates do not support server-side scripting languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26246e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26246e56 ">To create layout templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26246e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note The outermost containing element controls a form’s styling.

- If a form is by itself, the layout template for that form is used.
- If a form is on a landing page, the landing page layout template is used, and the form’s layout template is ignored.
- If a form is on a landing page built using the landing page builder, no layout template is used.

1. Open the Layout Templates page.
    - In Account Engagement, select **Marketing** | **Forms** | **Layout Templates**.
    - In the Lightning app, select **Content** and then **Layout Templates**.
2. Click **\+ Add Layout Template**.
3. Name the template.
4. Create or import styling using one of these methods.
    
    - On the Layout tab, add HTML and CSS. Don’t remove the `%%title%%`, `%%content%%`, and `%%description%%` variable tags because they populate content for your forms and landing pages.
    - Import styling from a website by clicking **Import layout from URL**. You must add the `%%title%%`, `%%content%%`, and `%%description%%` variable tags.
5. (Optional) Edit the Form and Site Search tabs. The default code is best for most cases.
6. Save your layout template.