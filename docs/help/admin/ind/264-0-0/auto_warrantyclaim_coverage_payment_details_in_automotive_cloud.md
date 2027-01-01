---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a43d0bac216b6c547bff2a3f947544ae474b7be16ad35945eaa35415dd714147
title: Claim Coverage Payment Details in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_warrantyclaim_coverage_payment_details_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_warrantyclaim_coverage_payment_details_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7d21bbdb48d170de57f2dfa77e110d94e1d21eaa0896c83dc1985076828d630
description: To rectify a causal part in a defective asset for a warranty claim, your company may incur multiple expenses, perform different labor services, and replace various parts. Create a Claim Coverage Payment Detail record to capture detailed information about each expense, repair, and labor service for a causal part. Warranty claim adjudicators can adjudicate warranty claims by determining the adjusted amount on a claim coverage payment detail. Review the fields available on the Claim Coverage record.
products:
  - Automotive
release: "264"
---
# Claim Coverage Payment Details in Automotive Cloud

To rectify a causal part in a defective asset for a warranty claim, your company may incur multiple expenses, perform different labor services, and replace various parts. Create a Claim Coverage Payment Detail record to capture detailed information about each expense, repair, and labor service for a causal part. Warranty claim adjudicators can adjudicate warranty claims by determining the adjusted amount on a claim coverage payment detail. Review the fields available on the Claim Coverage record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:34.82428115015975%">
          <col style="width:33.22683706070288%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123339e65">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123339e68">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d123339e71">Who Specifies the Value?</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The name of the claim coverage payment detail.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Claim Coverage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The claim coverage associated with the claim coverage payment detail.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The status of the Claim Coverage Payment Details record. For example, None, Approved,
              and Rejected.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The quantity of parts replaced or the number of labor hours.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The description for the claim coverage payment detail.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">
              <p>Specified by dealers while submitting a claim. </p>
              <p>To request manufacturers to
                authorize a repair or replacement for a product before submitting a warranty claim, select
                Pre Warranty Authorization.</p>
              <p style="margin-bottom:0;">To submit a warranty claim, select Warranty
                Claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Replacement Part</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The product part that's a replacement for the defective part.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Product Related Material</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The Product Related Material record that defines the association between the
              replacement part and the product associated with the claim.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Charge Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">
              <p>The type of charge.</p>
              <ul>
                <li>Expense</li>
                <li>Labor</li>
                <li>Replaced Part</li>
              </ul>
            </td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Charge Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The code set that identifies the labor charge or expense.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Price Book Entry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The entry of the product related to the replacement part in the price book.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers or claim adjudicators.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Claimed Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The amount claimed by the claimant for the repair or replacement.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Actual Expense</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The actual expense of the repair or replacement.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by dealers while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Adjusted Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">The amount for the repair or replacement that’s approved.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e65 ">Comment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e68 ">Comments provided by the adjudicator while adjudicating the claim coverage payment
              detail.</td>

            <td data-label="Who Specifies the Value?" class="slds-cell-wrap" style="vertical-align:top;" headers="d123339e71 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
        </tbody>
      </table>