---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5546790b813aa2b06d970aa7328d4f41216d1364aa6e4cd387d111a29c097efc
title: Customize Page Layouts for Revenue Management Features for Sales Agreements
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sa_revenue_page_layout.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sa_revenue_page_layout.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3a38a47a78db88225ca472708c4e769ef96e402af9228bd0579dd4a3f852c40a
description: Help key account managers select products from product catalogs, review product attributes, and get guidance prices for sales agreements. Add the required fields and buttons to the Sales Agreement and Sales Agreement Product page layouts. Customize the Sales Agreement Product multi-line layout.
products:
  - Manufacturing
release: "264"
---
# Customize Page Layouts for Revenue Management Features for Sales Agreements

Help key account managers select products from product catalogs, review product attributes, and get guidance prices for sales agreements. Add the required fields and buttons to the Sales Agreement and Sales Agreement Product page layouts. Customize the Sales Agreement Product multi-line layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24555e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24555e74 ">To modify page layouts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24555e74 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Ensure that you've customized the page layouts for Sales Agreement Foundations. See [Customize Page Layouts for Sales Agreement Foundations](https://help.salesforce.com/s/articleView?id=ind.sa_admin_pagelay_task.htm&release=264.0.0&type=5 "Give users the visibility into key information about sales agreements and help them submit sales agreements for approval by customizing the Sales Agreement and Sales Agreement Product record pages. A page layout controls the placement and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on an object record page. The page layout also determines which fields are visible, read only, and required.").

1. Add the required field and button to a page layout for the Sales Agreement object.
    1. From the object management settings for Sales Agreements, go to Page Layouts.
    2. Edit a Sales Agreement page layout.
    3. If needed, to help key account managers add products from your company's product portfolio, drag and drop the Browse Catalog button from the Buttons section of the palette onto the Standard Buttons section on the page.
    4. Drag the Price Adjustment Schedule field from the palette to the Sales Agreement Detail section on the page.
    5. Save your changes.
2. Add the required field and button to a page layout for the Sales Agreement Product object.
    1. From the object management settings for Sales Agreements, go to Page Layouts.
    2. Edit a Sales Agreement page layout.
    3. Drag the relevant fields from the palette to the Sales Agreement Detail section of the page.
        
        At a minimum, add the Product, List Price, Initial Total Quantity Value, Guidance Price, Price Waterfall, and Sales Price fields to the Sales Agreement Product page layout.
    4. Drag the Sales Agreement Product Attribute related list from the palette to the Related Lists section on the page.
    5. Save your changes.
3. Configure the side panel for the sales agreement table.
    1. On a sales agreement record page, click **Setup**, and then click **Edit Page**.
    2. Click the Agreement Terms component.
    3. On the properties panel for the component, select **Show side panel when users click a record link**.
    4. In the Select detail fields to display on the side panel section, click **Select**.
    5. From the Available list, select the fields that you want to show on the side panel, and move them to the Selected list.
    6. Click **Ok**.
    7. Save and activate the page.
4. Add the required fields to the multi-line layout for Sales Agreement Product.
    
    To help users get rules-driven prices of products in a sales agreement, add the Product, List Price, Initial Total Quantity Value, Guidance Price, Price Waterfall, and Sales Price field to the multi-line layout. For detailed steps, see [Edit Multi-Line Layouts for Sales Agreement Products](https://help.salesforce.com/s/articleView?id=ind.mfg_admin_multiline_layout_task.htm&release=264.0.0&type=5 "When an account manager adds a product to a sales agreement from a price book, they specify the quantities and prices for the product in the Edit Selected Sales Agreement Products window. In this window, each sales agreement metric is shown as a column. Salesforce admins can add, remove, and reposition the columns that are shown on the Edit Selected Sales Agreement Products window by customizing the multi-line layout of the Sales Agreement Product object. Admins can also add custom metrics to the multi-line layout.").