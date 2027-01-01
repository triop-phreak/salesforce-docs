---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 042e3ef33396043d9e4d5f2d9393d52c255158612ffb54b4cbff02770ec0da7e
title: Provider Card Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_cards_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_cards_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f9ed3b28565bcab3198787bdf0a0582276f523781df18ab7ede957adae9fcc46
description: Use the fields provided on the card setup page to configure your provider cards the way you want them.
products:
  - Health
release: "264"
---
# Provider Card Fields

Use the fields provided on the card setup page to configure your provider cards the way you want them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140678e36">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d140678e39">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Activate card?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Make this card available for inclusion on Account or Contact record pages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Name the Card</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Give the card a name that describes the two sides of the relationship it
              represents.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Reference Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Name that appears in Setup.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Developer Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Name used for API-level interaction.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">What page will this card appear on?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Cards can appear on an Account page or a Contact page. You’ll usually want a card for
              a practitioner to appear on the Account page of the facility where they work, and a card for
              a facility to appear on the Account page of a practitioner who works at that
              facility. For staff or physicians modeled as contacts, it can also appear on their Contact record page.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Select Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Select the object whose record pages the card will appear on.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Select Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Select the record type that this card will display on, if any.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d140678e36 ">How is this card related to the page where it appears?</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 "><strong>Same object</strong>: All the information you want to display is in the object where the card is
              shown. For example, you are displaying the card on a facility’s Account page and it
              contains the facility’s address and phone number, which are stored in the facility’s
              Account record.
            </td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 "><strong>Directly</strong>: The information you want to display is in an object that's directly related to the current
              object. For example, your facility card displays the name and contact information for the person who
              books appointments at the facility. The Account object has a lookup
              field to the Contact object, which contains that information.</td>

          </tr>
          <tr class="">
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 "><strong>Indirectly</strong>: The information you want to show is in a junction object
              that connects the base object to the page where the card is displayed. For example,
              Healthcare Practitioner Facility is an object that matches practitioners with the
              places where they work. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Which object holds the principal information this card will display?
              (This object is the hub from which you will jump up to three hops away in object relationships.)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">For example, if the main point of the card is to show the operating hours and contact
              information for the facility, choose Healthcare Facility. If the main point is to show a
              provider’s qualifications, choose Accreditation.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Select Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Select the object where the main information is stored.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Select Record Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">Select the record type that this card will display on, if any.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e36 ">Source Object</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d140678e39 ">The relationship field from the object named in "Select Object" to the respective Account or Contact.</td>

          </tr>
        </tbody>
      </table>