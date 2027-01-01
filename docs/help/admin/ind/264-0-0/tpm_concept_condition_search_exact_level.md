---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abe930f7a580dc8d1952426499c129e36e6442c78cfc069dc96cf62c5f04773a
title: Condition Search Based on Account and Product Dimensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_condition_search_exact_level.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_exact_level.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c2fa9cd502381b70539ec82c024208ff2aa4170315800dc381feca5dd6cab592
description: Understand the conditions returned for different combinations of account and product dimensions.
products:
  - Consumer Goods
release: "264"
---
# Condition Search Based on Account and Product Dimensions

Understand the conditions returned for different combinations of account and product dimensions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d98153e70">Condition Search Rule Configuration</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d98153e73">Conditions Returned For</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98153e79">Product Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98153e82">Account Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98153e85">Condition Anchor</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e79 ">Exact</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e82 ">Not_Relevant</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e85 ">Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e73 ">The system returns conditions only for the products that are maintained in the
              product measure table and for which the measure code is the same in the condition
              search rule and in the product measure table.</td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e79 ">Not_Relevant</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e82 ">Exact</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e85 ">Account</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e73 ">The system returns conditions only for the planning accounts that are
              maintained in the account measure table and for which the measure code is same in
              the condition search rule and in the account measure table.</td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e79 ">Exact</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e82 ">Exact</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e70 d98153e85 ">Account_Product</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d98153e73 ">The system returns conditions only for the planning accounts and products that
              are maintained in the account product measure table and for which the measure code
              is the same in the condition search rule and in the account product measure
              table.</td>

          </tr>
        </tbody>
      </table>