---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40fee0a569dd1a77a7a7956f7f8fe12c2914932a9e719e7b7e0653519061e713
title: Edit Multi-Line Layouts for Opportunity Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_opp_product_multiline.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 05524aeb29e01f51ecd6b67b00f28d2126ced300b1c662eb7f0fbf2dde1af236
description: Customize the columns that display when users add or edit items in the Products related list of an opportunity detail page.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Edit Multi-Line Layouts for Opportunity Products

Customize the columns that display when users add or edit items in the Products related list of an opportunity detail page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45455e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45455e75 ">To edit multi-line layouts for opportunity products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45455e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

In Salesforce Classic, the Multi-Line Layout columns appear when you click **Edit All** from the Products related list on an opportunity detail page.

In Lightning Experience, the Multi-Line Layout columns appear on the Edit All Products window that appears when you click **Edit Products** or **Add Products** | **Next** from the Products related list on an opportunity record page.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Multi-line layout is available only for page layouts on certain objects, such as Opportunity Product, Opportunity Split, Order Product, Contract Line Item, and Sales Agreement Product. If you don’t see the **Edit Multi-Line Layout** link in the page layout editor on an object layout, then multi-line layout isn’t supported for that object.

1. From the object management settings for Opportunity Product, go to **Page Layouts**.
2. Next to the name of an Opportunity Product page layout, click **Edit**.
3. Click **Edit Multi-Line Layout**.
4. Move fields between Available Fields and Selected Fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The Product and Quantity fields are required and can’t be removed from the layout.
5. Click **Save**.

#### See Also

- [Configure Fields on Multi-Line Layouts for Opportunity Products](https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline_fields.htm&release=264.0.0&type=5 "Before you can add a field to the Opportunity Product multi-line layout, the field must be visible on the Opportunity Product page layout. You make the field visible via the Product related list on an Opportunity object page layout.")
- [The Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&release=264.0.0&type=5 "The enhanced page layout editor is a tool for customizing your page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal. The enhanced page layout editor has all the functionality of the original page layout editor, but has more features and an easier-to-use interface.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")