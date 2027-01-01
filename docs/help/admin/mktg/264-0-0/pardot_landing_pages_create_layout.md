---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9286d875a183fa22f7872c0cd1e9a9a05ad0a7109a7a4f4ab1b9700bcf4b8e3c
title: Create Layout Templates for Landing Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_landing_pages_create_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_landing_pages_create_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78523b00a05d8870411deb613319c1ff48e9fd04fa95b6070664263351c8d046
description: Create a layout template to format landing pages, forms, and site search results in the classic landing page experience. Layout templates don’t support server-side scripting languages.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Create Layout Templates for Landing Pages

Create a layout template to format landing pages, forms, and site search results in the classic landing page experience. Layout templates don’t support server-side scripting languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d39546e56">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d39546e56 ">To create a classic layout template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d39546e56 ">
              <span>Account Engagement Administrator or Marketing
                role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Layout Templates page.
    - In Account Engagement, select **Marketing** | **Landing Pages** | **Layout Templates**.
    - In the Lightning app, select **Content** and then **Layout Templates**.
2. Click **\+ Add Layout Template**.
3. Name the template.
4. Create or import styling using one of these methods.
    
    - On the Layout tab, add HTML and CSS. Don’t remove the `%%title%%`, `%%content%%`, or `%%description%%` variable tags because they populate the content for your landing page.
    - Import styling from a website by choosing **From URL** from the Import Layout dropdown. Enter a URL and click **Import Now**. You must add the `%%title%%`, `%%content%%`, and `%%description%%` variable tags.
    - Choose a responsive template from the Import Layout dropdown, and click **Import Now**. Importing a template overwrites all code in the Layout tab.
5. (Optional) Edit the Form and Site Search tabs. The default code is best for most cases.
6. Save your layout template.

After you’ve created a layout template, use it to style landing pages.