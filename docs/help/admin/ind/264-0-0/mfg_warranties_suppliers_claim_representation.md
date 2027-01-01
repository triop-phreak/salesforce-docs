---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5ff8065d3d1cc0901c1c0706876bd6c47d7b5f7a47e72742e84c033d63696f5c
title: How Supplier Recovery Claims Information Is Represented in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_claim_representation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_claim_representation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2699ebaa39f149420f21b3b813dfef21427bdee2ebe35e27b5338e53e4bd84d8
description: Supplier recovery claim information is captured in the Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail records.
products:
  - Manufacturing
release: "264"
---
# How Supplier Recovery Claims Information Is Represented in Manufacturing Cloud

Supplier recovery claim information is captured in the Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Claim, claim item, claim coverage, and claim coverage payment detail records are created when you create supplier recover claims from warranty claims. Review the supplier recovery claim information that’s stored in the records and the key values in the records. To learn more, see [Create Supplier Recovery Claims](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_create_claims.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note To review and update Claims, Claim Items, Claim Coverages, Claim Coverage Payment Details, and Claim Participants, use the Warranty Supplier Recovery for Experience Cloud permission set.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20.040080160320638%">
          <col style="width:47.89579158316633%">
          <col style="width:32.06412825651302%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100564e75">Record</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100564e78">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d100564e81">Key Values</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e75 ">Claim</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e78 ">
              <p>This claim record contains high-level information about the supplier recovery
                claim.</p>
              <p style="margin-bottom:0;">Suppliers use claim records primarily to review the claim details and update the
                status of the claim.</p>
            </td>

            <td data-label="Key Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e81 ">
              <ul>
                <li>Claim Number: “SC-” is added to the name of the corresponding claim coverage
                  in the warranty claim.</li>

                <li>Claim Type Code: The value is ‘Supplier Recovery Claim’.</li>

                <li>Status Code: The value is ‘Draft’.</li>

                <li>Severity: The severity of the claim. It is derived from the severity of the
                  warranty claim.</li>

                <li>Account: The account of the supplier to whom the claim is being submitted. It
                  is the account associated with the supplier who supplied the causal part.</li>

                <li>Total Adjusted Amount: The claim amount that was approved. It is the sum of
                  the approved amount in all the claim coverage payment details related to this
                  claim.</li>

                <li>Total Claimed Amount: Total amount claimed by the manufacturer. It is the sum
                  of the adjusted amount of all claim coverage payment details related to this
                  claim.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e75 ">Claim Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e78 ">
              <p style="margin-bottom:0;">The claim item represents the defective asset that contains the causal part. The
                information in the claim item in a supplier recovery claim is derived from the
                corresponding claim item in the warranty claim. </p>
            </td>

            <td data-label="Key Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e81 ">
              <ul>
                <li>Name: “SCI-” is added to the name of the corresponding claim coverage in the
                  warranty claim.</li>

                <li>Asset: The asset that’s associated with the claim. This value is derived from
                  the corresponding claim item in the warranty claim.</li>

                <li>Claim: The parent supplier recovery claim that includes this claim item.</li>

                <li>Fault Date: The date when the fault occurred on the asset. This date is used
                  to identify the contract and sales contract line that is effective when the
                  fault occurred. This value is derived from the corresponding claim item in the
                  warranty claim.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e75 ">Claim Coverage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e78 ">
              <p style="margin-bottom:0;">The claim coverage represents the causal part for which the supplier recovery
                claim is created.</p>
            </td>

            <td data-label="Key Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e81 ">
              <ul>
                <li>Name: “SCC-” is added to the name of the corresponding claim coverage in the
                  warranty claim.</li>

                <li>Claim: The supplier recovery claim that’s associated with this claim
                  coverage.</li>

                <li>Claim Item: The claim item that’s related to the supplier recovery claim.</li>

                <li>Causal Part: The part of the defective asset that is being repaired or
                  replaced. This value is derived from the corresponding claim coverage in the
                  warranty claim.</li>

                <li>Total Claimed Amount: The total amount for the claim coverage that’s being
                  claimed.</li>

                <li>Total Adjusted Amount: The total amount for the claim coverage that’s
                  approved.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e75 ">Claim Coverage Payment Detail</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e78 ">
              <p>The claim coverage payment details represents the details of the expenses
                being claimed from the supplier. It captures information about each expense,
                repair, and labor service for a causal part.</p>
              <p>Here are the key values that
                determine if a supplier recovery claim coverage payment detail is created and how
                its claimed amount is derived.</p>
              <ul>
                <li>Number of suppliers for the causal part</li>

                <li>Account in the supplier recovery contract</li>

                <li>Unit price in the sales contract line for the supplier recovery contract</li>

                <li>Expense recovery type in the sales contract line</li>

                <li>Replacement part in the corresponding warranty claim coverage payment
                  detail</li>

                <li>Quantity in the corresponding warranty claim coverage payment detail</li>

              </ul>
              <p>Here’s how expense recovery type and replacement part determine the supplier
                recovery claim coverage payment detail.</p>
              <ul>
                <li>For expense recovery type as Part Expense:<ul>
                    <li>If the replacement part isn’t the same as the causal part, then the
                      supplier recovery claim coverage payment detail isn’t created.</li>
                    <li>If the replacement part is the same as the causal part, then the supplier
                      recovery claim coverage payment detail is created. The claimed amount in the
                      supplier recovery claim coverage payment detail is calculated as follows:
                      Claimed Amount = Quantity in Claim Coverage Payment Detail x Unit Price in
                      Sales Contract Line</li>
                  </ul>
                </li>

                <li>For expense recovery type as Total Expense:<ul>
                    <li>If the replacement part isn’t the same as the causal part, then the
                      supplier recovery claim coverage payment detail is created without a claimed
                      amount. You must specify the claimed amount.</li>
                    <li>If the replacement part is the same as the causal part, then the supplier
                      recovery claim coverage payment detail is created. The claimed amount in the
                      supplier recovery claim coverage payment detail is calculated as follows:
                      Claimed Amount = Quantity in Claim Coverage Payment Detail x Unit Price in
                      Sales Contract Line</li>
                  </ul>
                </li>

              </ul>
              <p>For a warranty recovery claim coverage payment detail for labor and other
                expense, a supplier recovery claim coverage payment detail is created without a
                claimed amount. You must specify the claimed amount.</p>
              <p style="margin-bottom:0;">If there are multiple
                suppliers for a part, the claim is created without an account in the supplier
                claim and without a claimed amount in the claim coverage payment details. You must
                specify this information.</p>
            </td>

            <td data-label="Key Values" class="slds-cell-wrap" style="vertical-align:top;" headers="d100564e81 ">
              <ul>
                <li>Name: “SCCPD-” is added to the name of the corresponding claim coverage
                  payment detail in the warranty claim.</li>

                <li>Claim Coverage: The claim coverage that’s associated with the claim coverage
                  payment detail.</li>

                <li>Charge Type: The type of the expense. This value is derived from the
                  corresponding claim coverage payment detail in the warranty claim.</li>

                <li>Charge Type Code: The code set that identifies the labor code or expense code.
                  This value is derived from the corresponding claim coverage payment detail in
                  the warranty claim.</li>

                <li>Replacement Part: The product part that's a replacement for the defective
                  part.</li>

                <li>Comment: The comment entered by the manufacturer or the supplier. The supplier
                  recovery claim coverage payment detail is created without this value.</li>

                <li>Quantity: The quantity of units of expenses in the claim coverage payment
                  detail. This value is derived from the corresponding claim coverage payment
                  detail in the warranty claim.</li>

                <li>Claimed Amount: The amount that the manufacturer claims from the supplier.
                  This amount can be derived automatically or specified by the manufacturer.</li>

                <li>Adjusted Amount: The amount that the supplier approves to reimburse the
                  manufacturer.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>