---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e16556528a4091542747a52a76e3351728f98390fc29020b5e392aed804b246
title: "Example: Supplier Recovery Claims in Manufacturing Cloud"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_term_code.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_term_code.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a22beef154a2407211007fdff4a9ccd80a5c195b16eb7acdb2b0a0e49131ffe
description: Capture information about claims, claim items, claim details, claim coverage, and claim coverage payment details.
products:
  - Manufacturing
release: "264"
---
# Example: Supplier Recovery Claims in Manufacturing Cloud

Capture information about claims, claim items, claim details, claim coverage, and claim coverage payment details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Oyster World Drillers, a distributor, submits the warranty claim for defective generator parts to Marine Exploration Corporation, the manufacturer. Marine Exploration Corporation reimburses the amount as stipulated in the warranty.

After paying Oyster World Drillers, the Supplier Recovery Specialist for Marine Exploration Corporation raises supplier recovery claims for the causal parts to seek reimbursement for the defective parts from the suppliers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Supplier and Contract Information">
      <caption>Supplier and Contract Information</caption>
      <colgroup>
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
        <col style="width:11.11111111111111%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e85">Suppliers</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e88">Supplier Product</th>
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d107484e91">Contract</th>
          <th scope="colgroup" class="slds-cell-wrap" colspan="5" style="vertical-align:top;" id="d107484e94">Sales Contract Line</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Suppliers" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e85 ">&nbsp;</td>

          <td data-label="Supplier Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e88 ">&nbsp;</td>

          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">Contract Number</td>

          <td data-label="Sales Contract Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">Account</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Contract</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Product</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Unit Price in US Dollars</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Expense Recovery Type</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Part Return Required?</td>

        </tr>
        <tr class="">
          <td data-label="Suppliers" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e85 ">Jellyfish Parts Co.</td>

          <td data-label="Supplier Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e88 ">Rotor</td>

          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">C001</td>

          <td data-label="Sales Contract Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">Jellyfish Parts Co.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">C001</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Rotor</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">4000</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Part Expense</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Yes</td>

        </tr>
        <tr class="">
          <td data-label="Suppliers" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e85 ">Crab Energies Inc.</td>

          <td data-label="Supplier Product" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e88 ">Battery</td>

          <td data-label="Contract" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">C002</td>

          <td data-label="Sales Contract Line" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e91 ">Crab Energies Inc.</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">C002</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Battery</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">6000</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">Total Expense</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e94 ">No</td>

        </tr>
      </tbody>
    </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Record A: Supplier Recovery Claim

Here’s the supplier recovery claim information for the first causal part of the defective generator, submitted by Marine Exploration Corporation to their supplier, Jellyfish Parts Co.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e205">Record</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e207">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e205 ">Claim</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e207 ">Marine Exploration Corporation raises a claim to reimburse the expenses
                  incurred because of defective parts provided by Jellyfish Parts Co. The supplier
                  recovery claim record is automatically created from the existing warranty
                  claim.</td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e205 ">Claim Item</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e207 ">The supplier recovery claim record contains information regarding the defective
                  asset, that is the Marine Generator Gold Y JS0609.</td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e205 ">Claim Coverage</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e207 ">
                  <p>Marine Exploration Corporation creates a claim coverage: </p>
                  <ul>
                    <li>Name: Rotor replacement</li>
                    <li>Causal Part: Rotor XE 509</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e205 ">Claim Coverage Payment Detail</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e207 ">
                  <p>Calculating the claimed amount details for the claim coverage:</p>
                  <ul>
                    <li>
                      <p>Jellyfish Parts Co.</p>Claim Coverage: One rotor replacement<ul>
                        <li>CCPD1: Rotor replacement claimed amount = 1 X $4000 = $4000<p>The unit
                            price for Rotor XE 509 is derived from the contract C001.</p>
                        </li>
                        <li>CCPD2: Labor for replacing the rotor claimed amount = 1 X $500 =
                          $500<p>This amount is manually derived from the corresponding warranty
                            claim coverage payment detail.</p>
                          <p>However, Marine Exploration
                            Corporation must remove the labor expenses before raising the supplier
                            recovery claim, because according to the contract, only part expenses are
                            covered.</p>
                        </li>
                      </ul>
                      <p>Comment: Returning the rotor based on the contract terms.</p>
                    </li>
                    <li>Total Claimed Amount = $4000</li>
                  </ul>
                  <p style="margin-bottom:0;">Marine Exploration Corporation submits the claim to the supplier for
                    reimbursement.</p>
                </td>
              </tr>
            </tbody>
          </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_example.png)

Example Record B: Supplier Recovery Claim

Here’s the supplier recovery claim information for the second causal part in the defective generator, submitted by Marine Exploration Corporation to their supplier, Crab Energies Inc.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e268">Record</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107484e270">Example</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e268 ">Claim</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e270 ">Marine Exploration Corporation raises a claim to reimburse the expenses
                  incurred because of defective parts provided by Crab Energies Inc. The supplier
                  recovery claim is automatically created from the existing warranty claim.</td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e268 ">Claim Item</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e270 ">The supplier recovery claim record contains information regarding the defective
                  asset, that is the Marine Generator Gold Y JS0609.</td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e268 ">Claim Coverage</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e270 ">
                  <p>Marine Exploration Corporation creates one claim coverage: </p>
                  <ul>
                    <li>Name: Defective battery</li>
                    <li>Causal Part: Battery MK 444</li>
                  </ul>
                </td>
              </tr>
              <tr class="">
                <td data-label="Record" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e268 ">Claim Coverage Payment Detail</td>
                <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d107484e270 ">
                  <p>Calculating the claimed amount details:</p>
                  <ul>
                    <li>
                      <p>Crab Energies Inc.</p>Claim Coverage: Overheating battery<ul>
                        <li>CCPD1: Replacing rotor claimed amount = 1 X $6000 = $6000<p>The unit price
                            for Rotor XE 509 is derived from the contract C001.</p>
                        </li>
                        <li>CCPD2: Labor for replacing defective rotor claimed amount = 1 X $500 =
                          $500<p>This amount is manually derived from the corresponding warranty
                            claim coverage payment detail.</p>
                        </li>
                      </ul>
                    </li>
                    <li>Total Claimed Amount = $6000 +$500 = $6500</li>
                  </ul>
                  <p style="margin-bottom:0;">Marine Exploration Corporation submits the claim to the supplier for a
                    payout.</p>
                </td>
              </tr>
            </tbody>
          </table>