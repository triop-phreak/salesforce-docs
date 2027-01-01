---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3cc2ee6661f6c14b1278570e1cd64aba0227a7b48fb2d9ee06b55cc4aa0bdd98
title: Revenue Schedule Lightning Component for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_setup_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69326810e1b1a96f80b5a6e7786e491041b963568d797efec65e82ba9a2628c8
description: The Revenue Schedule Lightning Component is the primary component that sales teams interact with when generating and managing revenue schedules for opportunities. Admins must add the component to Opportunity page layouts that the company's sales teams have access to.
products:
  - Media
release: "264"
---
# Revenue Schedule Lightning Component for Media

The Revenue Schedule Lightning Component is the primary component that sales teams interact with when generating and managing revenue schedules for opportunities. Admins must add the component to Opportunity page layouts that the company's sales teams have access to.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Component Location

The component is available on page layouts that are created for the Opportunity object. Admins can add the component either as a custom tab or as a section on Opportunity page layouts.

## Component Customizations

The component consists of a grid that displays a set of fields by default as grid columns. Admins can add other standard and custom fields as grid columns from these objects:

- Ad Opportunity Product
- Line Item Schedule
- Opportunity Line Item Schedule Actual
- Opportunity Product Split
- Opportunity Product
- Product
- User

When adding fields to the component, the admin must ensure that they add these default fields to the component:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89291e101">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d89291e104">Field Label</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e101 ">Product</td>

            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e104 ">Name</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e101 ">Opportunity Line Item Schedule Actual</td>

            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e104 ">
              <ul>
                <li>Adjusted Amount</li>

                <li>Billed Amount</li>

                <li>Booked Actual</li>

                <li>Delivered Amount</li>

                <li>End Date</li>

                <li>Start Date</li>

                <li>Last Modified Date</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e101 ">Line Item Schedule</td>

            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e104 ">Revenue</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e101 ">User</td>

            <td data-label="Field Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d89291e104 ">Name</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_tip.png)

Tip The Revenue Schedule component is most frequently used by the sales team. Before adding fields to the component, admins can work with the sales team to know which information is most relevant to them when working on revenue schedules.

#### See Also

- [_Salesforce Help_: Add and Customize Tabs on Lightning Pages Using the Lightning App Builder](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_add_tabs.htm&language=en_US)
- [_Salesforce Help_: Activate Lightning Experience Record Pages](https://help.salesforce.com/s/articleView?id=platform.lightning_app_builder_customize_lex_pages_activate.htm&language=en_US)