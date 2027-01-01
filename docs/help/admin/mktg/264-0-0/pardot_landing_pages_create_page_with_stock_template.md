---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb71e288796d98944b024b13d02153a35aa8dad2a7c8c7b563e719bba11ef20c
title: Create a Landing Page with a Stock Template
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_landing_pages_create_page_with_stock_template.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_landing_pages_create_page_with_stock_template.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5962209d1c35654b35734bc7d7c445b54fcd6fde92786508e6532d0a5ba12a5
description: Quickly create a classic landing page with a preformatted stock template.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create a Landing Page with a Stock Template

Quickly create a classic landing page with a preformatted stock template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91676e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91676e38 ">To create a classic landing page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91676e38 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_note.png)

Note

- When you place an Account Engagement form in a landing page, the form’s layout template isn’t displayed on the landing page. Use a layout template instead, or copy your form’s layout CSS and paste it into the script handler in Page Options.
- Stock templates aren’t responsive. If you need a responsive template, use a layout template or the [Enhanced Landing Page Experience](https://help.salesforce.com/s/articleView?id=mktg.pardot_lps_parent.htm&release=264.0.0&type=5 "As of Winter ’22, Account Engagement Lightning App users can choose which experience to use when creating landing pages. The enhanced landing page experience uses a drag-and-drop editor and can be accessed from Account Engagement Lightning App only. It’s built on Salesforce, and supports list views, actions, reporting, and other functionality that comes with Salesforce Lightning Experience.").

1. Open the Landing Pages page.
    - In Account Engagement, select **Marketing** | **Landing Pages** | **Landing Pages**.
    - In the Lightning app, select **Content** and then **Landing Pages**.
2. Click **\+ Add Landing Page**.
3. Step 1: Name
    1. Name the landing page.
    2. Enter a title. The title is displayed in the browser’s title bar when the page is viewed.
    3. Enter a description. This content is used for SEO in the <meta> description of your landing page.
    4. Choose a campaign.
    5. (Optional) Set an archive date. Archiving a landing page makes the page inactive, but the content displays when a prospect accesses the landing page URL after the archive date.
    6. (Optional) To prevent the landing page from appearing in search engine results, select **Hide from search engine indexing**.
    7. Click **Next**.
4. Step 2: Select Form
    1. Select a form option.
    2. (Optional). Select **Redirect the prospect instead of showing the form’s Thank You Content**, and enter a redirect URL. This option redirects the prospect instead of displaying Thank You content.
    3. Click **Next**.
5. Step 3: Content Layout
    1. Click **Stock Templates**.
    2. Select a stock template.
6. Step 4: Landing Page Content
    1. Use the editor to add content. Add scripts and control page defaults by clicking **Page Options**.
    2. When finished, click **Next**.
7. Confirm and save your landing page.

The landing page’s link is available on the read screen or by clicking **View Online**.