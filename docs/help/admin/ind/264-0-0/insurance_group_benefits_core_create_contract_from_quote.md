---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 96b29c8e7090601d20495947e9d91068f8c0a3d4ad07d9fd672520fe068de0aa
title: Create a Contract from a Quote
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_create_contract_from_quote.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_contract_from_quote.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f0d71e89c64fadea14e5e907faae4e644e6a5df6ef47e9cb1768d1abd034766
description: After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote.
products:
  - Insurance
release: "264"
---
# Create a Contract from a Quote

After you approve a group quote and the customer agrees to purchase coverage, create a contract from the quote.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d240710e68">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d240710e68 ">To create a contract</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d240710e68 ">Digital Insurance Group Census Quote Contract Management, Digital Insurance Group
            Census Quote Contract Management Partner Community</td>

        </tr>
      </tbody>
    </table>

Before you create contract, ensure that you add at least one of Account or Account for Quote to the quote. The contract defines the agreement between the insurance carrier and the group.

To create a contract, use the Create Contract from Quote API or build a screen flow that runs the Create Contract from Quote using Create Contract invocable action. You will be notified through a notification message confirming the creation of contract and related records.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note If you invoke this action from a flow, make sure to select **Manually assign variables (advanced)** when mapping outputs. The output field asyncBulkRequestId isn’t supported with the flow’s automatic variable mapping. If this option is left unchecked, the flow fails with an error.

You can also issue a contract from a confirmed quote by using a Screen Flow configured with the issueContract invocable action. The contract includes the products and coverages selected for the quote, along with the group class eligibility and member-specific configuration. To assign member plans automatically from contract eligibility, include the Should Auto Assign Plan option in your Screen Flow. See [Create the Group Insurance Contract](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_insurance_contract.htm&release=264.0.0&type=5 "Issue a group insurance contract from a confirmed quote by using a screen flow. The contract establishes the coverage, group class eligibility, and member-specific configuration for the contract term, and it becomes the basis for the enrollment census and the member policies that follow.") and [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.").

- **[Create the Group Insurance Contract](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_group_insurance_contract.htm&release=264.0.0&type=5)**  
    Issue a group insurance contract from a confirmed quote by using a screen flow. The contract establishes the coverage, group class eligibility, and member-specific configuration for the contract term, and it becomes the basis for the enrollment census and the member policies that follow.

#### See Also

- [Automated Member Plan Assignment for Group Benefits](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_auto_plan_assignment.htm&release=264.0.0&type=5 "Assign root plans and coverages to members and their dependents automatically from contract eligibility, eliminating redundant data entry across enrollment, endorsement, and renewal.")
- [Create the Enrollment Census From the Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_create_enrollment_census_from_quote.htm&release=264.0.0&type=5 "Copy the member plans, pricing, and overrides from a finalized quote census into an enrollment census.")
- [How Deep Clone Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5 "Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.")