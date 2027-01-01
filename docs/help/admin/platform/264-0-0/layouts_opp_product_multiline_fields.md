---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a427de4e88a3c06464c6250b1f8e782a327ca26f89189303ace6a5f0b055fb5c
title: Configure Fields on Multi-Line Layouts for Opportunity Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/layouts_opp_product_multiline_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09f3237267b04cd9eccbae8dbcf4915d923105c0a7b6ff6b22f7dcbfb650720f
description: Before you can add a field to the Opportunity Product multi-line layout, the field must be visible on the Opportunity Product page layout. You make the field visible via the Product related list on an Opportunity object page layout.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Configure Fields on Multi-Line Layouts for Opportunity Products

Before you can add a field to the Opportunity Product multi-line layout, the field must be visible on the Opportunity Product page layout. You make the field visible via the Product related list on an Opportunity object page layout.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33157e75">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33157e75 ">To edit multi-line layouts for opportunity products:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33157e75 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the object management settings for Opportunity, go to Page Layouts.
2. Next to the name of an Opportunity page layout, click **Edit**.
3. Scroll down to the Related Lists section.
4. On the Products related list, click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/resources-global/_corporate/images/wrench.png)).
5. Move fields between Available Fields and Selected Fields.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)
    
    Note The fields in the Selected Fields area become the list of column options available when you [configure multi-line layouts for Opportunity Products](https://help.salesforce.com/s/articleView?id=platform.layouts_opp_product_multiline.htm&release=264.0.0&type=5 "Customize the columns that display when users add or edit items in the Products related list of an opportunity detail page.").
6. Click **OK**.
7. Save the page layout.

#### See Also

- [The Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_pd.htm&release=264.0.0&type=5 "The enhanced page layout editor is a tool for customizing your page layouts in Salesforce, the Self-Service Portal, and the Salesforce Customer Portal. The enhanced page layout editor has all the functionality of the original page layout editor, but has more features and an easier-to-use interface.")
- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layout.htm&release=264.0.0&type=5 "Page layouts control the layout and organization of buttons, fields, s-controls, Visualforce, custom links, and related lists on object record pages. They also help determine which fields are visible, read only, and required. Use page layouts to customize the content of record pages for your users.")