---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 12d3af716a2f38d010a18633e9f297bb23b6f04016138c60b7c8fb4fad1f733c
title: Claim Fields in Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5af58f39e6065b9aa8e5363ebaf26aaa72420b4cb8ecb0da55dfde36d6022c04
description: A warranty claim is a request made by a partner, dealer, or distributor to the manufacturer to repair, replace, or provide a refund for a defective asset. Capture high-level information about a warranty claim such as its type, reason, and account in Claim records. Review the fields available on the Claim record.
products:
  - Manufacturing
release: "264"
---
# Claim Fields in Manufacturing Cloud

A warranty claim is a request made by a partner, dealer, or distributor to the manufacturer to repair, replace, or provide a refund for a defective asset. Capture high-level information about a warranty claim such as its type, reason, and account in Claim records. Review the fields available on the Claim record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Warranty claims adjudicators and partners can use Claim records to capture information for different purposes. To determine the level of access of each persona to different fields, customize the Claim record page layout and field-level security settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:31.948881789137378%">
          <col style="width:34.82428115015975%">
          <col style="width:33.22683706070288%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49748e71">Field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49748e74">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49748e77">Usage</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Claim Number</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The claim number in the claims management system.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Account</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The account related to the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners while submitting a claim. Required for all claims except
              supplier recovery claims, even if the field isn’t marked as required on the page
              layout.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Status</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">
              <p>The status of the claim.</p>
              <ul>
                <li>Draft</li>
                <li>Submitted</li>
                <li>Manual Review Needed</li>
                <li>Under Review</li>
                <li>Requested Information</li>
                <li>Approved</li>
                <li>Rejected</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules. Required.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Claim Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">
              <p>The type of the claim.</p>
              <ul>
                <li>Pre Warranty Authorization</li>
                <li>Warranty Claim</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">
              <p>Specified by partners while submitting a claim. </p>
              <p>To request manufacturers to
                authorize a repair or replacement for a product before submitting a warranty claim, select
                Pre Warranty Authorization.</p>
              <p style="margin-bottom:0;">To submit a warranty claim, select Warranty
                Claim.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Claim Reason</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The reason for initiating the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Claim Reason Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The category that the claim reason belongs to. For example, natural disaster and
              accident.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Severity</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">
              <p>The severity of the claim.</p>
              <ul>
                <li>High</li>
                <li>Medium</li>
                <li>Low</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">FNOL Channel</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">
              <p>The channel through which the loss was reported.</p>
              <ul>
                <li>Chatbot</li>
                <li>Mobile</li>
                <li>Phone</li>
                <li>Web</li>
              </ul>
            </td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners or claim adjudicators, or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Closed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">Indicates whether the claim has been closed.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Related Claim</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The claim that’s related to this claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners or claim adjudicators.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Currency ISO Code</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The ISO code of the currency related to the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by partners while submitting a claim.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Summary</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The description of the claim.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Total Adjusted Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The claim amount that was approved.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Auto-populated based on claim coverages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Total Claimed Amount</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The total amount that’s being claimed.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Auto-populated based on claim coverages.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Finalized Date</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The date on which the claim was marked resolved, with claim status as approved or
              rejected.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Specified by claim adjudicators or auto-populated based on any predefined
              rules.</td>

          </tr>
          <tr class="">
            <td data-label="Field" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e71 ">Usage Type</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e74 ">The usage type of the claim record.</td>

            <td data-label="Usage" class="slds-cell-wrap" style="vertical-align:top;" headers="d49748e77 ">Auto-populated or specified by the partners while submitting a claim. Make sure that
              the usage type is Manufacturing.</td>

          </tr>
        </tbody>
      </table>

![A Claim record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/warranty_claims.png)