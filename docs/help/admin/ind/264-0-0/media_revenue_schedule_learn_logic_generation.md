---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f66c6492bb05040d4717aa88c9c741b0b16b956c25eea50963b528561513898
title: Revenue Schedule Generation Logic for Media
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_revenue_schedule_learn_logic_generation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_revenue_schedule_learn_logic_generation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 57ed0165aa4e3bcee9d1180c71a76219a8066db95570f7d0ad3c13133e370267
description: Sales teams can generate different types of revenue schedules based on their requirements. For example, sales teams can generate revenue schedules based on either the broadcast or the Gregorian calendar, and can decide whether opportunity product budget is split across opportunity product schedules equally or in proration. Learn about how Media Cloud generates schedules and calculates budgets for different configurations.
products:
  - Media
release: "264"
---
# Revenue Schedule Generation Logic for Media

Sales teams can generate different types of revenue schedules based on their requirements. For example, sales teams can generate revenue schedules based on either the broadcast or the Gregorian calendar, and can decide whether opportunity product budget is split across opportunity product schedules equally or in proration. Learn about how Media Cloud generates schedules and calculates budgets for different configurations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud - Advanced</td></tr></tbody></table>

## What are the Factors that Drive the Logic for Opportunity Product Schedules?

Here are the list of factors that decide the logic for generating schedules:

- The start and end dates of opportunity products
- The type of calendar used to generate schedules
- The type of revenue split logic used to generate schedules

The number of schedules generated for an opportunity product depends on the opportunity product's start and end dates and not the opportunity's close date. The calendar type and the revenue split type for the opportunity is applied for all opportunity product schedules. Schedules for two products in an opportunity can't be generated using different calendar types and revenue split types.

## How do Schedules Differ Between Broadcast and Gregorian Calendars?

Here's how schedules are generated for opportunity products based on calendar type:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e94">Calendar Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e97">Schedule Generation Logic</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e100">Example Opportunity Product Period</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e103">Example Schedules</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calendar Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e94 ">Broadcast</td>

            <td data-label="Schedule Generation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e97 ">
              <ul>
                <li>Schedule start date: The first Monday of each broadcast calendar month<p>For
                    example, the first Monday of the November 2025 broadcast calendar is Monday,
                    October 27.</p>
                  <p>If an opportunity product's start date is in the middle of
                    the month, the first schedule of the opportunity product starts on the start
                    date of the opportunity product.</p>
                </li>

                <li>Schedule end date: The last Sunday of each broadcast calendar month<p>For
                    example, the schedule for December 2025 ends on Sunday, December 28.</p>
                  <p>If
                    an opportunity product's end date is in the middle of the month, the last
                    schedule of the opportunity product ends on the end date of the opportunity
                    product.</p>
                </li>

              </ul>
            </td>

            <td data-label="Example Opportunity Product Period" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100384e100 ">The Skyscrapper product’s start and end dates are November 1, 2025
              and December 31, 2025</td>

            <td data-label="Example Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e103 ">
              <ul>
                <li>Schedule 1 for November broadcast month: Starts on Saturday, November 1, 2025
                  and ends on Sunday, November 30, 2025</li>

                <li>Schedule 2 for December broadcast month: Starts on Monday, December 1, 2025
                  and ends on Sunday, December 28, 2025</li>

                <li>Schedule 3 for January broadcast month: Starts on Monday, December 29, 2025
                  and ends on Tuesday, December 31, 2025</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calendar Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e94 ">Gregorian</td>

            <td data-label="Schedule Generation Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e97 ">
              <ul>
                <li>Schedule start date: The first day of each month<p>If an opportunity product's
                    start date is in the middle of the month, the first schedule of the
                    opportunity product starts on the start date of the opportunity
                    product.</p>
                </li>

                <li>Schedule end date: The last day of each month<p>If an opportunity product's
                    end date is in the middle of the month, the last schedule of the opportunity
                    product ends on the end date of the opportunity product.</p>
                </li>

              </ul>
            </td>

            <td data-label="Example Schedules" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e103 ">
              <ul>
                <li>Schedule 1 for November: Starts on Saturday, November 1, 2025 and ends on
                  Sunday, November 30, 2025</li>

                <li>Schedule 2 for December: Starts on Monday, December 1, 2025 and ends on
                  Wednesday, December 31, 2025</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## How are Opportunity Product Schedules Represented on the Revenue Schedule Lightning Component?

The Revenue Schedule component organizes and groups schedules in monthly groups. The start and end dates of these monthly groups align with the start and end dates of the calendar that was used to generate schedules for the opportunity's products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e211">Calendar Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e214">Example Opportunity Product Schedules</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e217">Example Monthly Schedule Groups</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Calendar Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e211 ">Broadcast</td>

            <td data-label="Example Opportunity Product Schedules" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100384e214 ">The Skyscrapper product’s start and end dates are November 1, 2025
              and December 31, 2025The Skyscrapper product’s start and end dates are November 1,
              2025 and December 31, 2025</td>

            <td data-label="Example Monthly Schedule Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e217 ">
              <ul>
                <li>The schedule group for November broadcast calendar month starts on Monday,
                  October 29, 2025 but the November schedule for the Skyscrapper product starts on
                  Saturday, November 1, 2025</li>

                <li>The schedule group for January broadcast calendar month ends on Sunday,
                  January 25, 2026 but the January schedule for the Skyscrapper product ends on
                  Wednesday, December 31, 2025</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Calendar Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e211 ">Gregorian</td>

            <td data-label="Example Monthly Schedule Groups" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e217 ">
              <ul>
                <li>The schedule group for November Gregorian calendar month starts on Saturday,
                  November 1, 2025 and the November schedule for the Skyscrapper product also
                  starts on the same date</li>

                <li>The schedule group for December Gregorian calendar month ends on Wednesday,
                  December 31, 2025 and the December schedule for the Skyscrapper product also
                  ends on the same date</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## How is the Budget for an Opportunity Product Calculated?

The budget or projected revenue for a opportunity product is calculated by multiplying the product's sales price with the product quantity added to the opportunity. For example, the budget of the Skyscrapper product is $600 when sales price is $20 and quantity is 30.

## How is Budget Split Equally and in Proration Across Schedules?

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e297">Revenue Split Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e300">Budget Split Logic</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e303">Example Opportunity Product Budget</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100384e306">Example Opportunity Product Budget Split</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Revenue Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e297 ">Equal</td>

            <td data-label="Budget Split Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e300 ">The product's budget is split equally across schedules.</td>

            <td data-label="Example Opportunity Product Budget" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d100384e303 ">$600</td>

            <td data-label="Example Opportunity Product Budget Split" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e306 ">
              <p>For an opportunity product that runs from November 1, 2025 to December 31, 2025,
                here's how the budget is split equally:</p>
              <ul>
                <li>Budget split for broadcast calendar schedules:<ul>
                    <li>Schedule 1 for November broadcast month: $200</li>

                    <li>Schedule 2 for December broadcast month: $200</li>

                    <li>Schedule 3 for January broadcast month: $200</li>

                  </ul>
                </li>

                <li>Budget split for Gregorian calendar schedules:<ul>
                    <li>Schedule 1 for November: $300</li>

                    <li>Schedule 2 for December: $300</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Revenue Split Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e297 ">Prorated</td>

            <td data-label="Budget Split Logic" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e300 ">The product's budget is split across schedules based on the number of days in
              each schedule.</td>

            <td data-label="Example Opportunity Product Budget Split" class="slds-cell-wrap" style="vertical-align:top;" headers="d100384e306 ">
              <p>For an opportunity product that runs from November 1, 2025 to December 31, 2025,
                here's how the budget is split in proration:</p>
              <ul>
                <li>Budget split for broadcast calendar schedules:<ul>
                    <li>Schedule 1 for November broadcast month: $295.08</li>

                    <li>Schedule 2 for December broadcast month: $275.41</li>

                    <li>Schedule 3 for January broadcast month: $29.51</li>

                  </ul>
                </li>

                <li>Budget split for Gregorian calendar schedules:<ul>
                    <li>Schedule 1 for November: $295.08</li>

                    <li>Schedule 2 for December: $304.92</li>

                  </ul>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## How do Budgets and Actual Amounts Roll Up for Each Monthly Group?

On the Revenue Schedule component, the budget from all the schedules that are part of a monthly group are aggregated and rolled up to the monthly group. This helps sales team to get an aggregated view of the budget for a month. The component columns that display actual amounts such as booked, delivered, and booked also aggregate the amounts from all the schedules of a monthly group and roll the total up to the monthly group.

![Broadcast calendar-based schedules with equal budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Broadcast calendar-based schedules with equal budget split

![Revenue schedules for broadcast calendar with equal split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_broadcast_equal_example.png)

![Broadcast calendar-based schedules with prorated budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Broadcast calendar-based schedules with prorated budget split

![Revenue schedules for broadcast calendar with prorated split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_broadcast_prorated_example.png)

![Gregorian calendar-based schedules with equal budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Gregorian calendar-based schedules with equal budget split

![Revenue schedules for Gregorian calendar with prorated split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_gregorian_equal_example.png)

![Gregorian calendar-based schedules with prorated budget split](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_example.png)

Gregorian calendar-based schedules with prorated budget split

![Revenue schedules for Gregorian calendar with prorated split logic.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/revenue_schedule_gregorian_prorated_example.png)