---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3701f1eafca97a0957006fcb31c8af6c91a53661266604d78ae93eb65a18be4
title: Create and Implement a Quick Action Page (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lightning_app_builder_create_quick_action_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_create_quick_action_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb860eb6932ee9c7b20fdccd886819b930a4c58411a7ec5758de2b9a37282743
description: A quick action page is a Lightning page that defines the UI for a page-based quick action. You can configure the fields, sections, visibility rules, and layout that users see when they trigger the action. You can build a quick action page one time in Lightning App Builder and associate it with multiple quick actions. When you update the quick action page, your changes apply to all actions that use it.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create and Implement a Quick Action Page (Beta)

A quick action page is a Lightning page that defines the UI for a page-based quick action. You can configure the fields, sections, visibility rules, and layout that users see when they trigger the action. You can build a quick action page one time in Lightning App Builder and associate it with multiple quick actions. When you update the quick action page, your changes apply to all actions that use it.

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
            <td class="slds-cell-wrap" style="vertical-align:top;">Quick action pages available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Group</strong>, <strong>Essentials</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76100e93">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76100e93 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76100e93 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note

Page-based quick actions and quick action pages is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

1. From Setup, enter App Builder in the Quick Find box, then select **Lightning App Builder**.
2. Click **New**.
3. Select **Quick Action Page** and then click **Next**.
4. Give your quick action page a label, select its target object, and then click **Next**.
    
    The label can be up to 80 characters.
5. Select the page template and click **Done**.
6. Customize the fields on the page.
    
    You can reorder fields by dragging them up and down, add fields from the palette, or remove fields by hovering over them on the canvas and clicking ![Delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/extend_click/images/lab_component_trash_icon.png).
7. Save your quick action page.
8. [Create a page-based quick action for the same object](https://help.salesforce.com/s/articleView?id=platform.page_based_quick_action_create.htm&release=264.0.0&type=5 "Page-based quick actions are object-specific and use a \"Quick Action Page\" type of Lightning page to define their layout. You configure the fields, sections, visibility rules, and layout that users see when they trigger the action in the Lightning App Builder."), and associate it with the quick action page you created.
    
    Quick action pages are available for object-specific quick actions on desktop only.
9. Add the page-based quick action to the Dynamic Highlights Panel or Dynamic Related List - Single components on a record page.