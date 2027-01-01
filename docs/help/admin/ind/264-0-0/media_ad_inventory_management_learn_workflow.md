---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 379e07e67b9e49897183b7751c43efa6f19b9d1295c3cb3869c8fb88082dd500
title: Advertising Inventory Management Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_ad_inventory_management_learn_workflow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_ad_inventory_management_learn_workflow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eea1d3624340ca08fcf05abd2ffe57172f06f8ba1554f88720411685abfa0f24
description: Users with various roles and associations within a media organization use the advertising inventory calendar to manage and oversee the scheduling and availability of slots. The inventory calendar enables different team members to efficiently coordinate, update, and monitor the allocation of advertising space, ensuring smooth planning and execution of media campaigns.
products:
  - Media
release: "264"
---
# Advertising Inventory Management Workflow

Users with various roles and associations within a media organization use the advertising inventory calendar to manage and oversee the scheduling and availability of slots. The inventory calendar enables different team members to efficiently coordinate, update, and monitor the allocation of advertising space, ensuring smooth planning and execution of media campaigns.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited editions with Media Cloud- Growth or Media Cloud- Advanced</td></tr></tbody></table>

Let's consider the example of two advertising inventory sellers at Gotham Media for Dreamscape Flowers, Sarah and John. Sarah manages DreamHouse Realty, while John manages Cloud Kicks. Both use the booking calendar to reserve different types of inventory for the planning period from March 1 to March 14, 2025, at Dreamscape Flowers, Brooklyn, New York. Sarah and John can efficiently schedule and coordinate their advertising slots, ensuring that each brand's needs are met without overlapping or conflicting reservations.

On February 19, 2025, the booking calendar for Dreamscape Flowers shows the following inventory availability:

| Inventory Type | Location | Total Capacity | Availability Status |
| --- | --- | --- | --- |
| End Cap | End Cap at Dreamscape Flowers | 1 | Available |
| Digital Signage | Digital Checkout Screen at Dreamscape Flowers | 5 | Available 5/5 |

On February 19, 2025, at 10 AM, Sarah books slots for DreamHouse Realty's product launch with the following details:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d103862e109">Inventory Type</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e112">Quantity</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e115">Reservation Period</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e118">Offer Price</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e121">System Actions and Calendar Updates</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Inventory Type" headers="d103862e109">End Cap</td>
        <td class="slds-cell-wrap" data-label="Quantity" headers="d103862e112">1</td>
        <td class="slds-cell-wrap" data-label="Reservation Period" headers="d103862e115">March 1- March 14, 2025</td>
        <td class="slds-cell-wrap" data-label="Offer Price" headers="d103862e118">$100</td>
        <td class="slds-cell-wrap" data-label="System Actions and Calendar Updates" headers="d103862e121">
          <ul>
            <li>Creates reservation records</li>

            <li>End Cap shows Reserved- DreamHouse Realty from March 1- 14</li>

          </ul>

        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Inventory Type" headers="d103862e109">Digital Checkout Screen</td>
        <td class="slds-cell-wrap" data-label="Quantity" headers="d103862e112">2</td>
        <td class="slds-cell-wrap" data-label="Reservation Period" headers="d103862e115">March 1- March 14, 2025</td>
        <td class="slds-cell-wrap" data-label="Offer Price" headers="d103862e118">$100</td>
        <td class="slds-cell-wrap" data-label="System Actions and Calendar Updates" headers="d103862e121">
          <ul>
            <li>Creates reservation records</li>

            <li>Digital Checkout Screen shows Available (3/5 Screens) with demand details Reserved:
              2- DreamHouse Realty</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

On February 19, 2025, 10 AM, John checks availability and adds inventory to media plan for Cloud Kicks' new product launch.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d103862e187">Inventory Type</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e190">Quantity</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e193">Offer Price</th>
        <th class="slds-cell-wrap" scope="col" id="d103862e196">System Actions and Calendar Updates</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Inventory Type" headers="d103862e187">Digital Checkout Screen</td>
        <td class="slds-cell-wrap" data-label="Quantity" headers="d103862e190">1</td>
        <td class="slds-cell-wrap" data-label="Offer Price" headers="d103862e193">$120</td>
        <td class="slds-cell-wrap" data-label="System Actions and Calendar Updates" headers="d103862e196">
          <ul>
            <li>Creates media plan line items for Cloud Kicks Refresh</li>

            <li>Digital Checkout Screen shows Available (2/5 Screens) with demand details Reserved:
              2 DreamHouse Realty, Added to Media Plan: 1 Cloud Kicks</li>

          </ul>

        </td>
      </tr>
    </tbody></table>

Sarah confirms the reservation with DreamHouse Realty before the hold expiry. The media plan is approved, contracted, and converted to an order. The Digital Checkout Screen on the inventory calendar shows Available (2/5 Screens) with demand details Booked: 2 DreamHouse Realty, Added to Media Plan: 1 Cloud Kicks.