---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34898c97a7c21d2e1bafc9259e96696ebd2753716578e10b4609356d6e2ca116
title: Transfer Vehicles to a Dealership to Meet Customer Demand
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_search_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_search_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 906bb5bb9301648d33baacef883edef1b60198207e1e6827ce890b5426bf3cff
description: Sometimes customers request a specific vehicle model at the dealer location nearest to them but the location doesn’t have adequate inventory on hand. You can quickly search for vehicles that meet the customer’s specification within a specified distance range to see which location can fulfill the demand. After analyzing the results, you can transfer the inventory. This example shows how an inventory manager can search for vehicles and transfer them using the Vehicle Inventory Search framework in Automotive Cloud.
products:
  - Automotive
release: "264"
---
# Transfer Vehicles to a Dealership to Meet Customer Demand

Sometimes customers request a specific vehicle model at the dealer location nearest to them but the location doesn’t have adequate inventory on hand. You can quickly search for vehicles that meet the customer’s specification within a specified distance range to see which location can fulfill the demand. After analyzing the results, you can transfer the inventory. This example shows how an inventory manager can search for vehicles and transfer them using the Vehicle Inventory Search framework in Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

District sales managers at Neo Motors want to find a list of all blue vehicles for the model NeoSport. They want to limit the search to 10 kilometers from California so that the transfer takes minimal time. Finally, they want to transfer the relevant vehicles to the dealer location that’s nearest to a customer who has expressed interest in a blue NeoSport vehicle of the LS variant.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19169e64">Requirement</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d19169e67">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e64 ">Search Criteria</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e67 ">
            <p>In the Search Criteria section, a user enters <kbd>NeoSport</kbd> as a value
              for the field Model Name, and enters <kbd>Blue</kbd> as a value for the field
              Exterior Color.</p>
            <p>For Relative Location, the user selects <strong class="uicontrol">California</strong>, and for Maximum
              Distance Range, he selects <strong class="uicontrol">10 km</strong>.</p>
            <p style="margin-bottom:0;">The user clicks <strong class="uicontrol">Search</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e64 ">Search Results Display</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e67 ">
            <p>In the Search Results section, the user sees a list of ten vehicles with details such as
              the vehicle name, dealer name, model year, and the vehicle classification.</p>
            <p style="margin-bottom:0;">The dealer name and vehicle name for each record are displayed as hyperlinks so that users
              can click them to view the Account and Vehicle records.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e64 ">Search Results Aggregation</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e67 ">
            <p style="margin-bottom:0;">The user selects <strong class="uicontrol">Variant Name</strong> as the grouping and aggregation
              criteria to see the results segmented by vehicle variant such as NeoSport LS and NeoSport
              XE. The user can see that there are 6 records for the NeoSport LS group and 4 in the
              NeoSport XE group. The user can click the NeoSport LS group to focus on the 6 records.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e64 ">Search Results Sorting</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e67 ">
            <p style="margin-bottom:0;">The user can also sort the results by Model Year so that they can view the most latest
              vehicle models first.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e64 ">Search Results Action</td>

          <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d19169e67 ">
            <p style="margin-bottom:0;">The user selects 2 records out of the 6 filtered results. The user then clicks Transfer
              Product and selects Dream Dealers South California as the Destination Location because it’s
              nearest to the customer. After the action is complete, the user can view the list of Product
              Transfer records along with the serialized product name, destination location, quantity, and
              other details.</p>
          </td>

        </tr>
      </tbody>
    </table>

To start a new search, the user can click **Clear Selection**.