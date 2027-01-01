---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a20923d3631baaddee9927f3befc6666f0bafe7c4cf74c677c6aa33cfde2ac84
title: Advertising Inventory Booking Logic and Calendar Representation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_learn_booking_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_booking_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 17b61447a89848f76dac4b249dfa59ac25d1ff8afd98c8ec37d5d05f14d6ad14
description: Get to know about the logic that the advertising inventory management system employs to get different types of inventories booked.
products:
  - Media
release: "264"
---
# Advertising Inventory Booking Logic and Calendar Representation

Get to know about the logic that the advertising inventory management system employs to get different types of inventories booked.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

The booking logic for each inventory model is summarized in the following table.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d96315e54">Inventory type</th>
        <th class="slds-cell-wrap" scope="col" id="d96315e57">Description</th>
        <th class="slds-cell-wrap" scope="col" id="d96315e60">Booking Logic</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Inventory type" headers="d96315e54">Fixed Placement</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d96315e57">A specific, identifiable ad space location reserved by an advertiser for a set
          period. </td>
        <td class="slds-cell-wrap" data-label="Booking Logic" headers="d96315e60">Books one unit.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Inventory type" headers="d96315e54">Capacity- Based</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d96315e57">Multiple identical, interchangeable units of an Ad Space at the a store or in a
          newsletter or magazine.</td>
        <td class="slds-cell-wrap" data-label="Booking Logic" headers="d96315e60">
          <ul>
            <li>Reduces the available count when the ad space is reserved or booked.</li>

            <li>Increases the available count when the reservation is released or canceled.</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Inventory type" headers="d96315e54">Share of Voice (SoV) / Rotational</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d96315e57">Digital screens at the entrance, aisle, and checkout, and in-store audio systems
          featuring multiple ads that rotate in a loop. </td>
        <td class="slds-cell-wrap" data-label="Booking Logic" headers="d96315e60">Adds up the booked SoV percentages and the total booked SoV does not exceed the
          full capacity. Each advertiser has a minimum and maximum SoV that they can
          book.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Inventory type" headers="d96315e54">Impression- Based</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d96315e57">Digital properties and ad spaces whose forecast availability is measured in terms
          of views or impressions.</td>
        <td class="slds-cell-wrap" data-label="Booking Logic" headers="d96315e60">Tracks total booked impressions against the total capacity, which is a forecast for
          a period.</td>
      </tr>
    </tbody></table>