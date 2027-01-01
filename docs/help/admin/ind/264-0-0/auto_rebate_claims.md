---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a377d383da3ee02d80ff6302fb7dd852274ad7c87b8abf5c991bac8cc5ab22c4
title: Report Sales of Vehicles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_rebate_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_rebate_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fed7f43693e080594e4e4b43d09b494cf8887a06b877c0fb947a4b7a5dab0610
description: Dealers can strengthen collaboration with original equipment manufacturers (OEMs) by creating granular retail delivery reports (RDRs) for vehicles. Create a Rebate Claim record to report a vehicle sale with key information, such as the odometer reading at the time of delivery, trade of parts between different dealers, and other details. Meet advanced business needs, such as rebate calculations and dealer performance analysis by converting rebate claims to Transaction Journal records.
products:
  - Automotive
release: "264"
---
# Report Sales of Vehicles

Dealers can strengthen collaboration with original equipment manufacturers (OEMs) by creating granular retail delivery reports (RDRs) for vehicles. Create a Rebate Claim record to report a vehicle sale with key information, such as the odometer reading at the time of delivery, trade of parts between different dealers, and other details. Meet advanced business needs, such as rebate calculations and dealer performance analysis by converting rebate claims to Transaction Journal records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Here’s how you can use the fields on a Rebate Claim record to report sale of vehicles.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22459e64">FIELD</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22459e67">DESCRIPTION</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Claim Number</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The reference number of the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Claim Date</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The date of the submission of the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Claimed By Account Number</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The reference number of the dealer account that submits the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Claimed by Account</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The account name of the dealer who submits the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Product Code</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The product code of the associated vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Product</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The product record of the associated vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Quantity</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The quantity of the associated vehicle. </td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Claim Amount</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The total amount for which the vehicle is sold. If your company uses Salesforce Rebate
            Management, the amount is used in rebate payout calculations.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Program Reference Number</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The reference number of the rebate program that's related to the claim. Specify this
            field if your company uses Salesforce Rebate Management.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Reference Price Per Unit</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The agreed-upon price for a unit of the product.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Description</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The description of the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Vehicle</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The vehicle associated with the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Vehicle Delivery Status</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">
            <p>The delivery status of the associated vehicle. The status can be as follows:</p>
            <ul>
              <li>Planned</li>

              <li>In Transit</li>

              <li>Under Inspection</li>

              <li>Delivered.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Vehicle Delivery Odometer Reading</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The odometer reading of the associated vehicle at the time of delivery.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Asset</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">
            <p style="margin-bottom:0;">The asset record of the associated vehicle. If you’re submitting claims for a part or
              accessory, select the asset record related to the part or accessory. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Asset Sale Type</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The type of sale of the associated asset: Lease, Loan, or Cash.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Asset Identification Number</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">
            <p style="margin-bottom:0;">The unique identifier of the associated asset, such as a vehicle identification number
              (VIN) or the serial number of an accessory. If you’re submitting claims for a part or
              accessory, select the asset record related to the part or accessory. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Sale Approval Date</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The date on which the OEM approves the retail delivery report of the dealer and
            acknowledges the sale of the vehicle.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Participating Account Number</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The account number of the end customer related to the claim. When the claim is
            submitted by the dealer, specify the account number of the customer.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Participating Account</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The account record of the customer or a partner that’s related to the claim.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Traded-From Account</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The account of the dealer who purchases a product from another dealer or distributor to
            complete inventory requirements.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Traded-To Account</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The account of the dealer who sells a product to another dealer or distributor who
            further fulfills the final demand.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Sale Price Per Unit</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">The price at which a unit of the product is sold.</td>

        </tr>
        <tr class="">
          <td data-label="FIELD" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e64 ">Processing Status</td>

          <td data-label="DESCRIPTION" class="slds-cell-wrap" style="vertical-align:top;" headers="d22459e67 ">
            <p>The processing status of the claim record. The status can be as follows:</p>
            <ul>
              <li>New</li>

              <li>System Processed</li>

              <li>System Failed</li>

              <li>Rejected</li>

              <li>Approved</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table> ![A Rebate Claim record reporting sale of a vehicle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_rdr_rebate_claim.png)

OEMs can configure company-specific business rules to validate claims. Dealers can fix any errors and resubmit the claims. After an OEM approves a claim and acknowledges the sale, the claim can be converted into Transaction Journal records. The transactions can be processed further for downstream business purposes, such as reports and analytics, rebate calculations, and inventory management.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example

Dream Dealers, Dallas, an electric car dealership, wants to report the sale of a used car to Neo Motors, an OEM. Here are some details about the resale transaction:

- Dream Dealers procured red seat covers that the customer wanted from Speedy Motors, another dealership.
- Neo Motors., uses Salesforce Rebate Management to calculate and process rebate payout. Dream Dealers is enrolled in the North American Electric Car Dealers rebate program, whose Program Reference Number is 0120401094AZD.

Here’s how Dream Dealers report the sale as a Rebate Claim record:

- Claimed by Account: Dream Dealers
- Product: Turbo Electric Car 25XE
- Quantity: 1
- Program Reference Number: 0120401094AZD
- Vehicle: Turbo Electric Car 25XE
- Asset: Turbo Electric Car 25XE A53023
- Vehicle Delivery Status: In Transit
- Vehicle Delivery Odometer Reading: 1400
- Asset Sale Type: Cash
- Asset Identification Number: 4Y1SL65848Z411439
- Traded-From Account: Speedy Motors
- Traded-To Account: Dream Dealers
- Processing Status: New

Dream Dealers submits the claim to Neo Motors. Neo Motors specifies the Sale Approval Date and changes the Processing Status to Approved after validating the claim.