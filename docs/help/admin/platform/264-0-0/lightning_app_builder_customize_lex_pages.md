---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb9db22e10bba13e62be50382bd2d8d3164287e301340e7fbd3b2246c17dde4b
title: Create and Configure Lightning Record or Home Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_customize_lex_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de6e20ed306269c996eff1d5ab92d1ff78e0185027fce409b43de8d55453e8ab
description: Use the Lightning App Builder to add, remove, or reorder components on a record or Home page to give users a customized view.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create and Configure Lightning Record or Home Pages

Use the Lightning App Builder to add, remove, or reorder components on a record or Home page to give users a customized view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning App Builder available in: both Salesforce Classic and Lightning
              Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning Home and utility bar pages available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Lightning app and record pages available in: both the Salesforce mobile app and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Email application pane pages available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>,
                <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
                Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d94520e106">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d94520e106 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d94520e106 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Create a record or Home page for Lightning Experience in one of these ways.
    - Create a page from the Lightning App Builder list page in Setup. Enter App Builder in the Quick Find box, then select **Lightning App Builder**, click **New**, and step through the page creation wizard.
        
        To create an empty page, select a page template. To create a page prepopulated with standard components, clone the system default page.
    - Clone an existing custom Lightning page from its detail page or from the Lightning page list in Setup.
    - Click **New Page** from the Pages list inside the Lightning App Builder.
    - From the Setup menu on a record page, select **Edit Page**.
        
        ![Edit Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lex_lab_edit_page.png)
        
        When you select **Edit Page** for the first time, Salesforce makes a copy of the standard record page. This copy is what you edit in the Lightning App Builder. If a customized record page exists and is active, selecting Edit Page opens that page to edit.
2. In the Lightning App Builder, add, edit, or remove components and fields.
    
    To add a component or field, drag it from the palette onto the canvas. To remove an item from the canvas, select it and then click ![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_component_trash_icon.png), or press Delete on your keyboard. Reorder components by dragging them around the canvas.
    
    You can add fields to a record page only by placing them inside a Field Section component or the Dynamic Highlights Panel component.
3. In the page properties, give your customized page a unique, descriptive label.
    
    To get to the page properties, click **Page** from the breadcrumb at the top of the properties pane.
4. Save your page.
    
    To make your customized page available to your Lightning Experience and mobile users, you must activate it. You can activate the page from the Save dialog when you save it for the first time or later using the Activation button.

#### See Also

- [Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&release=264.0.0&type=5 "With the Lightning App Builder, you can create, update, delete, and change the order of tabs and tab sets on record, app, and Home pages in Lightning Experience. Configure the tabs that your users see, name them whatever you like, and add components to each tab.")
- [Lightning App Builder Considerations](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_considerations.htm&release=264.0.0&type=5 "Keep these considerations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.")
- [Lightning App Builder Limits and Limitations](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_limitations.htm&release=264.0.0&type=5 "Keep these limits and limitations in mind when working with Lightning pages and Lightning apps in the Lightning App Builder.")