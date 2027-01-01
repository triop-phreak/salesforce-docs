---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2ab8ff75b926e5164079b14e2e3a774a842adb988d32a426218fefc9e47dede5
title: Update a Booking
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_hotel_gear_booking_update.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_hotel_gear_booking_update.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bf4b341c2014ec8cff846c9b75fefe8afdd89edc435504ffdd7b7544d82494fd
description: You can use the Booking ETL data feed to update booking information in Personalization, such as updating a check-in time that wasn’t in the initial booking.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Update a Booking

You can use the Booking ETL data feed to update booking information in Personalization, such as updating a check-in time that wasn’t in the initial booking.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19032e38">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19032e38 ">To update a booking using the Booking ETL data feed:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19032e38 ">A role with Administrator permissions</td>

          </tr>
        </tbody>
      </table>

To update a booking with new information, include the entire contents of the booking in the file. Include all line items for the booking, even if they aren’t changing.

If the Booking ETL file has a bookingID from a previously recorded booking, Personalization removes any records for that booking.