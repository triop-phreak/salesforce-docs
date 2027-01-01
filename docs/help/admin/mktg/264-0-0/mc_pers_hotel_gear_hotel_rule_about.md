---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27b766d563ca32ddbc6313004ad912789a742b59f06267630c380197c6137aac
title: About Hotel Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_hotel_gear_hotel_rule_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_hotel_rule_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35abb942bdc6eff25267b7fb88d6f76dbe8b86ca8805bc7dae79e66787645b20
description: Learn more about hotel rules used in the Hotel Gear integration.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# About Hotel Rules

Learn more about hotel rules used in the Hotel Gear integration.

## Available Hotel Rules

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:75%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21881e41">
              <p style="margin-bottom:0;">Rule Name</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21881e47">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e41 ">
              <p style="margin-bottom:0;">Booking Schedule</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e47 ">
              <p style="margin-bottom:0;">Target or segment customers based on a scheduled check-in or check-out
                time.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e41 ">
              <p style="margin-bottom:0;">Total Nights Stayed</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e47 ">
              <p style="margin-bottom:0;">Target or segment customers based on the number of nights they stay over
                a time range.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e41 ">
              <p style="margin-bottom:0;">Add-On Purchases</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e47 ">
              <p style="margin-bottom:0;">Target or segment customers based on booking add-on purchases.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e41 ">
              <p style="margin-bottom:0;">Booking Status</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e47 ">
              <p style="margin-bottom:0;">Target or segment customers based on their booking status, which you
                configure in the Hotel Gear.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Rule Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e41 ">
              <p style="margin-bottom:0;">Travel Party Size</p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d21881e47 ">
              <p style="margin-bottom:0;">Target or segment customers based on the number of booked guests, adults,
                or children.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Hotel Rules

Booking Schedule

- Scheduled hotel check-in today.
- Scheduled hotel check-in in the next three days.
- Scheduled hotel check-out in the past four days.

Total Nights Stayed

- The total nights stayed is equal to four nights in the past 30 days.
- The total nights stayed is greater than five nights for all time.
- The total nights stayed is from 5 to 10 nights in the past 90 days.

Add-On Purchases

- The add-ons purchased include any add-on for a booking in the next four days.
- The add-ons purchased include any of the following add-ons: airport transit, spa package, or room cot for a booking in the next 45 days.
- The add-ons not purchased include any add-on for a booking in the next 45 days.

Booking Status

- Hotel booking status is canceled at any property in the next two days.
- Hotel booking status is reserved at any of the following properties: hotel 1, hotel 2, from 5 to 30 days ago.
- Hotel booking status is wait listed at any property in the past 30 days.

Travel Party Size

- The number of guests is equal to five for a hotel booking in the next three days.
- The number of adults is at most two for a hotel booking today.
- The number of children is at least three for a hotel booking in the next 30 days.