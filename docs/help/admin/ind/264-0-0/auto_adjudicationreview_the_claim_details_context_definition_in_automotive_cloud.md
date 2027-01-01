---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e066ec644818e863aa4abee2f8f74ada88bb0db8e7347944c6d4887263946512
title: Review the Claim Details Context Definition in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_adjudicationreview_the_claim_details_context_definition_in_automotive_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_adjudicationreview_the_claim_details_context_definition_in_automotive_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b11125349803ae7816190527f078df5b06a0e6ccb4a3c289a29f131fc6881f04
description: Use the Claim Details context definition to effectively retrieve claims data spread across multiple objects and fields, and then consume the consolidated data in an expression set. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.
products:
  - Automotive
release: "264"
---
# Review the Claim Details Context Definition in Automotive Cloud

Use the Claim Details context definition to effectively retrieve claims data spread across multiple objects and fields, and then consume the consolidated data in an expression set. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## What Are Context Definitions and Context Tags?

The Claim Details context definition represents a canonical, hierarchical structure of warranty claim information.

The structure essentially maps multiple predefined nodes ad attributes with Salesforce objects. The nodes and attributes in the structure are mapped to the Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail objects.

The mappings of the nodes to objects help fetch claims data from the objects into the definition. Each node and attribute is associated with a context tag that facilitate the querying and updating of the claims data in the consuming applications such as expression sets and flows.

Use the context tags from the context definition in applications such as Expression Set Builder to supply appropriate claims data in the application. Context tags in the Claim Details context definition represent specific pieces of information about a warranty claim. For example, the ClaimItemFaultDate context tag represents the date of occurrence of the fault in a defective asset.

Context tags can also be used to update the context definition.

To add context tags from the Claim Details Context Definition in an expression set, create an expression set and specify Warranty Claim as its usage type and Claim Details as its context definition. Use context tags as list variables in step elements.

## What Do You Get in the Claim Details Context Definition?

Review the context tags mapped to different nodes and attributes in the Claim Details context definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107133e98">Node</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107133e101">Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107133e104">Tag Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d107133e107">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d107133e98 ">Claim</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">Claim</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Information about a claim. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">Account</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Name of the account that initiates the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">The type of the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimApproved</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Indicates if the claim is approved or not.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimTotalClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Total amount being claimed in the claim record.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimReasonType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Reason for initiating the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimStatus</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Status of the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d107133e98 ">Claim Item</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimItem</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Information about the claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimItemParentClaimId</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">ID of the claim related to the claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">Asset</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Name of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">RepairDate</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Date of repair of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ProductFamily</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Product family of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">AssetUsage</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Usage value of the asset at the time of occurrence of the fault.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">AssetUsageUnitOfMeasure</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Unit of measure for the usage value of the asset. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">FaultDate</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Date of occurrence of the fault in the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ProductCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Product code of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">Product</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Product of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d107133e98 ">Claim Coverage</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimCoverage</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Information about a claim coverage.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">FaultCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Code set that uniquely identifies the fault caused by the part.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">CausalPart</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">ID of the product part that causes the issues related to the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">CausalPartCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Code of the product part that causes the issues related to the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimCvrTotalClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Total amount being claimed in the claim coverage record.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d107133e98 ">Claim Coverage Payment Detail</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ClaimCoveragePaymentDetail</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Information about the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ChargeType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Type of labor charge or expense.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ChargeTypeCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Unique code that identifies the labor charge or expense.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ReplacementPart</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Product part that's a replacement for the defective part. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">ReplacementPartCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">ID of the product part that's a replacement for the defective part. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailQuantity</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Quantity of parts replaced or the number of labor hours. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Amount claimed by the claimant as a part of the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailApproved</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Indicates if the claim coverage payment detail is approved or not.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailAdjustedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Amount the manufacturer intends to pay to the claimant for the repair, replacement, or
              labor service to rectify a causal part in the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailStatus</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Status of the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e101 ">PaymentDetailActualExpense</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e104 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d107133e107 ">Actual expense of the part replacement or labor service in the claim coverage payment
              detail.</td>

          </tr>
        </tbody>
      </table>