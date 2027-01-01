---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a469e715cdbb750b3f12fd2bf5eae1f04d26851d36f6f7deeeaa99f8cc6c562f
title: Claim Coverage Payment Detail Fields in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_coverage_payment_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverage_payment_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3ff6846dfd2c594445450cba75a2921815a494ee13c619c047d674615baef8f0
description: To rectify a causal part in a defective asset for a warranty claim, your company can incur multiple expenses, perform different labor services, and replace various parts. Create a Claim Coverage Payment Detail record to capture detailed information about each expense, repair, and labor service for a causal part. Warranty claim adjudicators can adjudicate warranty claims by determining the adjusted amount on a claim coverage payment detail. Review the fields available on the Claim Coverage record.
products:
  - Manufacturing
release: "264"
---
# Claim Coverage Payment Detail Fields in Manufacturing Cloud

To rectify a causal part in a defective asset for a warranty claim, your company can incur multiple expenses, perform different labor services, and replace various parts. Create a Claim Coverage Payment Detail record to capture detailed information about each expense, repair, and labor service for a causal part. Warranty claim adjudicators can adjudicate warranty claims by determining the adjusted amount on a claim coverage payment detail. Review the fields available on the Claim Coverage record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Warranty claims adjudicators and partners can use Claim Coverage Payment Detail records to capture information for different purposes. To determine the level of access of each persona to different fields, customize the Claim Coverage Payment Detail record page layout and field-level security settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:34.82428115015975%">
          <col style="width:33.22683706070288%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97598e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97598e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d97598e77">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The name of the claim coverage payment detail.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Claim Coverage</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The claim coverage that’s associated with the claim coverage payment detail.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The status of the Claim Coverage Payment Details record. For example, None, Approved,
              and Rejected.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Quantity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The quantity of parts replaced or the number of labor hours.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The description for the claim coverage payment detail.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners while submitting a claim. </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Replacement Part</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The product part that's a replacement for the defective part.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Charge Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">
              <p>The type of charge.</p>
              <ul>
                <li>Expense</li>
                <li>Labor</li>
                <li>Replaced Part</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Charge Type Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The code set that identifies the labor charge or expense.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Price Book Entry</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The entry of the product that’s related to the replacement part in the price
              book.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners or claim adjudicators.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Claimed Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The amount claimed by the claimant for the repair or replacement.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Actual Expense</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The actual expense of the repair or replacement.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Adjusted Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">The amount for the repair or replacement that’s approved.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e71 ">Comment</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e74 ">Comments provided by the adjudicator while adjudicating the claim coverage payment
              detail.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d97598e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
        </tbody>
      </table>

![A Claim Coverage Payment Detail record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_coverage_payment_detail.png)