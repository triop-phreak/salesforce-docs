---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9603df2734ff3bda0476cf09593a5bee3e10b390e1d1e66f5039e0db1a98e854
title: Manual Adjudication of Warranty Claims
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_adjudicate_manual.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_adjudicate_manual.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35fd0beea694bd3b39d82f45565733eea4b41698b8abe815f3c813b90c28a87a
description: Warranty claim adjudicators can adjudicate warranty claims by examining information on the defective assets, by checking asset warranties and warranty terms, and by tracking their causal parts on the preconfigured Claims record page. The Claims record page pulls relevant information from various sources to give warranty claim adjudicators a view of every aspect of the warranty claim. Warranty claim adjudicators can drill down to the required information by opening records as subtabs and can determine the approved amount for each claim coverage payment detail.
products:
  - Manufacturing
release: "264"
---
# Manual Adjudication of Warranty Claims

Warranty claim adjudicators can adjudicate warranty claims by examining information on the defective assets, by checking asset warranties and warranty terms, and by tracking their causal parts on the preconfigured Claims record page. The Claims record page pulls relevant information from various sources to give warranty claim adjudicators a view of every aspect of the warranty claim. Warranty claim adjudicators can drill down to the required information by opening records as subtabs and can determine the approved amount for each claim coverage payment detail.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Warranty claim adjudicators can use these tabs on the Claims record page.

## Details

![Details tab on a Claim record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_details.png)

The Details tab on the Claim record page shows information about the warranty claim, including its reason, type, status, total claimed amount, and total adjusted amount.

## Claim Items

![The Claim Item tab on the Claim record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claim_items_tab.png)

The Claim Items tab on the Claim record page shows information about the related claim item, asset warranties, claim coverages, and claim coverage payment details as different cards. Claim adjudicators can expand and collapse these cards and open a record as a subtab. They can determine the approved amount for the claim by editing the Adjusted Amount value. Claim adjudicators can view these cards on the Claim Items tab.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:17.32418524871355%">
          <col style="width:28.30188679245283%">
          <col style="width:22.641509433962266%">
          <col style="width:31.73241852487136%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57304e103">Card</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57304e106">Usage</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57304e109">Information Shown</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57304e112">Information Source</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d57304e103 ">Claim Item (1)</td>

            <td data-label="Usage" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d57304e106 ">View details of the defective assets related to the warranty
              claim.</td>

            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Asset Name</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Asset field on the Claim Item record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Fault Date</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Fault Date field on the Claim Item record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Repair Date</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Repair Date field on the Claim Item record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Asset Usage</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Asset Usage Value and Asset Usage Unit of Measure fields on the Claim Item
              record</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d57304e103 ">Asset Warranty (2)</td>

            <td data-label="Usage" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d57304e106 ">Examine the warranty terms associated with the defective asset.</td>

            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Asset Warranty</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Asset Warranty Number field on the Asset Warranty record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Warranty Type</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Warranty Type field on the Asset Warranty record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Warranty Term</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Warranty Term field on the Asset Warranty record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Start Date</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Start Date field on the Asset Warranty record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">End Date</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">End Date field on the Asset Warranty record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Active</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Active field on the Warranty Term record associated with this Asset Warranty
              record</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d57304e103 ">Claim Coverage (3)</td>

            <td data-label="Usage" class="slds-cell-wrap" rowspan="6" style="vertical-align:top;" headers="d57304e106 ">Track each causal part in the defective asset, along with the total
              claimed and approved amount to rectify it.</td>

            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Causal Part</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Causal Part field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Fault Code</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Fault Code field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Asset Warranty</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Asset Warranty field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Coverage Type</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Coverage Type field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Total Claim Amount</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Total Claimed Amount field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Total Adjusted Amount</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Total Adjusted Amount field on the Claim Coverage record</td>

          </tr>
          <tr class="">
            <td data-label="Card" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d57304e103 ">Claim Coverage Payment Detail (4)</td>

            <td data-label="Usage" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d57304e106 ">Review each expense incurred, labor service performed, and part replaced
              to rectify a causal part. Determine the approved amount by editing the Adjusted Amount
              value.</td>

            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Name</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Name field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Charge Type</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Charge Type field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Charge Type Code</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Charge Type Code field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Replaced Part</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Replacement Part field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Quantity</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Quantity field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Claimed Amount</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Claimed Amount field on the Claim Coverage Payment Detail record</td>

          </tr>
          <tr class="">
            <td data-label="Information Shown" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e109 ">Adjusted Amount</td>

            <td data-label="Information Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d57304e112 ">Adjusted field on the Claim Coverage Payment Detail record</td>

          </tr>
        </tbody>
      </table>

## Documents

![The Documents tab on the Claim record page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/claims_documents.png)

The Documents tab on the Claim record page helps claim adjudicators view and manage the supporting documents submitted by partners.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Admins can design company-specific pages to adjudicate warranty claims by using the preconfigured Omnistudio FlexCards, Integration Procedures, and Omnistudio Data Mappers available with Warranty Lifecycle Management.

#### See Also

- [How Warranty Claim Information Is Represented in Manufacturing Cloud](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims_concept.htm&release=264.0.0&type=5 "Learn how you can capture information about warranty claims, defective assets, existing warranty coverage, and expenses incurred to repair defective assets.")