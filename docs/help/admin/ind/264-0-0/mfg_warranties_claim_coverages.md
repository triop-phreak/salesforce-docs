---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 28ea7ab06324f5ed5f742bf0c066f47e352d6d8afc68cf7dbf1d3b90a6c043f5
title: Claim Coverage Fields in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claim_coverages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claim_coverages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8032e0c9f0ed5e5760af6ca9ce9bd5ba41e3c60b69f6be1547b29605437344
description: There can be multiple parts in a defective asset that cause the issues related to a claim. Create a claim coverage for each causal part in a defective asset that requires repair or replacement. Capture detailed information about the defective asset such as its associated warranty, fault code, and coverage type. Review the fields available on the Claim Coverage record.
products:
  - Manufacturing
release: "264"
---
# Claim Coverage Fields in Manufacturing Cloud

There can be multiple parts in a defective asset that cause the issues related to a claim. Create a claim coverage for each causal part in a defective asset that requires repair or replacement. Capture detailed information about the defective asset such as its associated warranty, fault code, and coverage type. Review the fields available on the Claim Coverage record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Warranty claims adjudicators and partners can use Claim Coverage records to capture information for different purposes. To determine the level of access of each persona to different fields, customize the Claim Coverage record page layout and field-level security settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:34.82428115015975%">
          <col style="width:33.22683706070288%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122812e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122812e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d122812e77">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Name</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The name of the claim coverage.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Claim</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The claim that’s associated with this claim coverage.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Claim Item</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The claim item that’s associated with the claim coverage.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim. Required, even if the field isn’t
              marked as required on the page layout.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Claim Participant</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The claim participant that’s associated with this claim coverage.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Asset Warranty</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The asset warranty that's associated with the asset selected in the claim
              item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Causal Part</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The product part that causes the issues related to the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Product Related Material</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The Product Related Material record that defines the association between the causal
              part and the product associated with the claim item.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">
              <p>The status of the claim coverage.</p>
              <ul>
                <li>Approved</li>
                <li>Denied</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Description</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The description of the coverage for the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Coverage Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">
              <p>The type of the warranty coverage for the causal part.</p>
              <ul>
                <li>None</li>
                <li>Standard Warranty</li>
                <li>Extended Warranty</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Fault Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The code set that uniquely identifies the fault caused by the part.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">External Work Order Reference</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The external identifier of the work order that’s related to this claim
              coverage.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Specified by or claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Total Claimed Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The total amount for the claim coverage that’s being claimed.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Auto-populated based on claim coverage payment details.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e71 ">Total Adjusted Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e74 ">The total amount for the claim coverage that’s approved.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d122812e77 ">Auto-populated based on claim coverage payment details.</td>

          </tr>
        </tbody>
      </table>

![A Claim Coverage record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_coverage.png)