---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e7e9b738651747493e7cc2155360da790d9b835195a717a418328a0e635075c
title: Context Definition for Warranty Claim Adjudication Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_context_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_context_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4065f8b35e8fda4e3f3e2581d078f9a2689cbe13022dba750d2080a2e8d8b8d5
description: Warranty Lifecycle Management has a predefined context definition called Claim Details that enables the efficient retrieval and consumption of warranty claims data in various applications. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.
products:
  - Manufacturing
release: "264"
---
# Context Definition for Warranty Claim Adjudication Processes

Warranty Lifecycle Management has a predefined context definition called Claim Details that enables the efficient retrieval and consumption of warranty claims data in various applications. The Claim Details context definition consists of a data structure for claims data, mappings to data sources, and context tags to enable consuming applications to use claims data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Claim Details Context Definition

The Claim Details context definition includes these elements.

- A canonical, hierarchical structure of warranty claim information. The structure is defined with nodes and attributes.
- A mapping of the context structure to the Salesforce objects that the claims data must be fetched from. The nodes and attributes in the structure are mapped to the Claim, Claim Item, Claim Coverage, and Claim Coverage Payment Detail objects.
- Context tags that help applications consume and update the required claims data in the context definition. Context tags in the Claim Details context definition represent specific pieces of information about a warranty claim. For example, the ClaimItemFaultDate context tag represents the date of occurrence of the fault in a defective asset.

## Context Tags in the Claim Details Context Definition

Use the context tags from the context definition in applications such as Expression Set Builder to supply appropriate claims data in the application. Context tags can also be used to update the context definition. To add context tags from the Claim Details Context Definition in an expression set, create an expression set and specify Warranty Claim as its usage type and Claim Details as its context definition. Use context tags as list variables in step elements.

Review the context tags in the Claim Details context definition.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104527e97">Node</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104527e100">Context Tag</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104527e103">Tag Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d104527e106">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="7" style="vertical-align:top;" headers="d104527e97 ">Claim</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">Claim</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Information about a claim. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">Account</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Name of the account that initiates the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">The type of the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimApproved</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Indicates if the claim is approved or not.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimTotalClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Total amount being claimed in the claim record.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimReasonType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Reason for initiating the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimStatus</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Status of the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="10" style="vertical-align:top;" headers="d104527e97 ">Claim Item</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimItem</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Information about the claim item.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimItemParentClaimId</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">ID of the claim related to the claim item. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">Asset</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Name of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">RepairDate</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Date of repair of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ProductFamily</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Product family of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">AssetUsage</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Usage value of the asset at the time of occurrence of the fault.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">AssetUsageUnitOfMeasure</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Unit of measure for the usage value of the asset. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">FaultDate</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Date of occurrence of the fault in the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ProductCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Product code of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">Product</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Product of the defective asset.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="5" style="vertical-align:top;" headers="d104527e97 ">Claim Coverage</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimCoverage</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Information about a claim coverage.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">FaultCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Code set that uniquely identifies the fault caused by the part.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">CausalPart</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">ID of the product part that causes the issues related to the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">CausalPartCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Code of the product part that causes the issues related to the claim.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimCvrTotalClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Total amount being claimed in the claim coverage record.</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d104527e97 ">Claim Coverage Payment Detail</td>

            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ClaimCoveragePaymentDetail</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Node Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Information about the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ChargeType</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Type of labor charge or expense.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ChargeTypeCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Unique code that identifies the labor charge or expense.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ReplacementPart</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Product part that's a replacement for the defective part. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">ReplacementPartCode</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">ID of the product part that's a replacement for the defective part. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailQuantity</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Quantity of parts replaced or the number of labor hours. </td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailClaimedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Amount claimed by the claimant as a part of the claim coverage payment
              detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailApproved</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Indicates if the claim coverage payment detail is approved or not.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailAdjustedAmount</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Amount the manufacturer intends to pay to the claimant for the repair,
              replacement, or labor service to rectify a causal part in the claim coverage payment
              detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailStatus</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Status of the claim coverage payment detail.</td>

          </tr>
          <tr class="">
            <td data-label="Context Tag" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e100 ">PaymentDetailActualExpense</td>

            <td data-label="Tag Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e103 ">Attribute Tag</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d104527e106 ">Actual expense of the part replacement or labor service in the claim coverage
              payment detail.</td>

          </tr>
        </tbody>
      </table>