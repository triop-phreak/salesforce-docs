---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3be0c31cb42dc55e6fdc3da6d5bb1062498af77988451f94aaade3b697d71d6
title: Explore Revenue Schedule Lightning Component for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_manage_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_manage_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d654be2bd697335e446efdf5a7ac7e08f08ab647c283353dd443d3fda85f9fdb
description: While generating revenue schedules and managing revenue schedules, sales team members primarily work out of the Revenue Schedule Lightning component. The sales team must understand how to work with the component on opportunities before they start generating revenue schedules.
products:
  - Media
release: "264"
---
# Explore Revenue Schedule Lightning Component for Media

While generating revenue schedules and managing revenue schedules, sales team members primarily work out of the Revenue Schedule Lightning component. The sales team must understand how to work with the component on opportunities before they start generating revenue schedules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## Revenue Schedule Component Before Generating Schedules

![The Revenue Schedule component without any schedules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_empty.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53194e72">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53194e75">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e72 ">1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e75 ">Choose whether the revenue schedules that they want to generate for an
              opportunity must follow the broadcast calendar or the Gregorian calendar.</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e72 ">2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e75 ">
              <p>Decide how projected revenue for the opportunities products are split across
                the schedules generated for the opportunity products. The split options are:</p>
              <ul>
                <li>Equal: The budget of the opportunity product is divided across all schedules
                  equally</li>

                <li>Prorated: The budget of the opportunity product is divided across all
                  schedules based on the number of days in each schedule</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e72 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e75 ">
              <p>Select an end date that applied to all the products in the
                opportunity.</p>
              <p style="margin-bottom:0;">Each opportunity product must have an end date to decide how many schedules must be generated for
                each opportunity product. Before generating revenue schedules, the sales team can
                either apply one end date for all opportunity products or go the Ad Opportunity
                Product record related to each opportunity product and select a unique end date
                for the opportunity product.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e72 ">4</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e75 ">
              <p>Generate revenue schedules for all the products that are part of the
                opportunity.</p>
              <p style="margin-bottom:0;">The option to generate schedules is only active for specific
                opportunity stages. The sales team can work with the admin to select the
                opportunity stages when the revenue schedules can be generated.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Revenue Schedule Component After Generating Schedules

![The Revenue Schedule component with schedules.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_generated.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53194e159">Callout</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d53194e162">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e159 ">1</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e162 ">
              <p>View the months for which schedules are generated along with the budget for each
                month, and the start and end dates of the month.</p>
              <p style="margin-bottom:0;">To view the product schedules for each month, expand the groups.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e159 ">2</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e162 ">
              <p style="margin-bottom:0;">View the products for which schedules are generated for a month along with the
                budget allocated to each product schedule, and the start and end dates of the
                product schedule.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e159 ">3</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e162 ">View the budget for each schedule in a month and review the total budget for
              the month that's automatically calculated by aggregating the budget of the
              individual schedules.</td>

          </tr>
          <tr class="">
            <td data-label="Callout" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e159 ">4</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d53194e162 ">
              <p>View how the budget for the product schedules are split across the opportunity
                team members.</p>
              <p style="margin-bottom:0;">To view the budget split by team members, make sure that the opportunity products
                are split among the opportunity team. To learn about how to split opportunity and
                opportunity products among team members, see <a href="https://help.salesforce.com/s/articleView?id=sales.opp_splits_manage.htm&amp;language=en_US" target="_blank">Share Revenue by Using Opportunity Splits and
                  Opportunity Product Splits</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

To learn about the logic that's used to generated opportunity product revenue schedules, see [Revenue Schedule Generation Logic for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_generation.htm&release=264.0.0&type=5 "Sales teams can generate different types of revenue schedules based on their requirements. For example, sales teams can generate revenue schedules based on either the broadcast or the Gregorian calendar, and can decide whether opportunity product budget is split across opportunity product schedules equally or in proration. Learn about how Media Cloud generates schedules and calculates budgets for different configurations.").

## Revenue Schedule Component After Actual Revenue is Available During Order Execution

![The Revenue Schedule component with actual amounts.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_actual.png)

 
| Callout | Description |
| --- | --- |
| 1 | View the actual amounts booked, delivered, and billed to the advertiser for each product schedule. |
| 2 | View the aggregated actual amount for a month. |

## Revenue Schedule Component After Adjusted Amount is Calculated During Order Execution

![The Revenue Schedule component with actual amounts and adjustments.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_component_adjusted.png)

 
| Callout | Description |
| --- | --- |
| 1 | Calculate the adjusted amounts for future schedules based on the actual amounts from the past schedules. |
| 2 | View the adjusted amounts for each product schedule for which actual amounts aren't available yet. |
| 3 | View the aggregated adjusted amount for a month. |

#### See Also

- [_Salesforce Help_: Logic for Generating Revenue Schdules and Calculating Adjustments](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic.htm&language=en_US)
- [_Salesforce Help_: Set Default Preferences for Revenue Schedule for Media](https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_setup_config.htm&language=en_US)