---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9affbf98dfb9c473158c4780d794b9618bab69a3cc63d9d3b7f6047bc22cc633
title: Work in a Kanban View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/kanban_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.kanban_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77163deae4992f3085c87d5eef5f90f0dc92729944203aacca4a8437a47e40da
description: Narrow the records you want to focus on by searching and filtering a kanban view, and view records by record type. Update records by dragging, or edit a card without leaving the kanban view. If your Salesforce admin has set up key fields and guidance, you see them in the details panel. If you’re viewing opportunities, alerts help you move deals ahead.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Work in a Kanban View

Narrow the records you want to focus on by searching and filtering a kanban view, and view records by record type. Update records by dragging, or edit a card without leaving the kanban view. If your Salesforce admin has set up key fields and guidance, you see them in the details panel. If you’re viewing opportunities, alerts help you move deals ahead.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer </strong>Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45883e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45883e80 ">To create kanban views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45883e80 ">
              <p>Read on the type of record included in the view</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Customize List
                Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45883e80 ">To create, edit, or delete public list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45883e80 ">Manage Public List Views</td>

          </tr>
        </tbody>
      </table>

1. In a list view, click ![List View](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/icon_table_120.png) and select **Kanban** ![(the kanban icon)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/kanban_120.png).
    
    Toggle between a kanban view and the corresponding list view any time.
2. Zero in on the records you want to track.
    1. If your records are assigned to two or more record types, click to view each type.
    2. To narrow the view by keyword, search the list.
    3. To narrow the view by field or record owner, click ![Filter](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/icon_filterList.png) and set the filters you want.
        
        ![Kanban view of all opportunities, with a column for each opportunity stage and several cards (for records) in each column. There are tabs for three record types (a), the search box (b), and the filter icon (c)](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/kanban_use.png)
3. Move a record to the next column by dragging the card.
    
    ![A kanban view of all opportunities with a card in mid-drag between the Proposal and Negotiation stages](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/kanban_card_dragged.png)
4. Show or hide the details panel by clicking ![Show or hide the details panel](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/icon_display_text_60.png). You can edit key fields inline, without leaving the kanban view. If your Salesforce admin has configured key fields and guidance for the step, the panel includes that information.
    
    ![A kanban view of all opportunities with a card in the Qualification column selected, and the details panel open](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/kanban_details_panel.png)

In a kanban view of opportunities, hover over an alert for a tip on moving the deal ahead, such as creating a task.

![A kanban view of all opportunities, with an alert opened. The alert says No Open Activities and includes links for creating a task or event.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/kanban_opportunities.png)

#### See Also

- [Considerations for Using Kanban Views](https://help.salesforce.com/s/articleView?id=xcloud.kanban_considerations.htm&release=264.0.0&type=5 "If you use kanban views, review considerations for using them with certain objects and other features.")