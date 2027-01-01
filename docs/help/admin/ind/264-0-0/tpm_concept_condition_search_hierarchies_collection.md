---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 392eb1782c8531521db3c05f20c2a10bd781b0de95136109c29632e678b64fa3
title: Condition Search for Collection Search Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_condition_search_hierarchies_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_hierarchies_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 00473e4b62e4ecc0c5aa49cb8ea6890368d862f4f5ae35ceb05f5c98aa68dd8b
description: Understand the conditions returned for different combinations of account and product dimensions when the search type is set to Collection.
products:
  - Consumer Goods
release: "264"
---
# Condition Search for Collection Search Type

Understand the conditions returned for different combinations of account and product dimensions when the search type is set to Collection.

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
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d18080e74">Condition Search Rule Configuration</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d18080e77">Conditions Returned For</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18080e83">Product Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18080e86">Account Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18080e89">Condition Anchor</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d18080e92">Search Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e83 ">Not_Relevant</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e89 ">Account</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e92 ">Collection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e77 ">
              <p>The system returns conditions only for the accounts that are maintained in the
                account measure table and for which the measure code is the same in the condition
                search rule and in the account measure table. The system reads condition values only
                for the planning account and the accounts that are above the account in the account
                hierarchy on the specific date.</p>
              <p style="margin-bottom:0;">After the system determines all the valid
                conditions, all the condition values are added and the total value is returned as
                the resultant value for the day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e86 ">Not_Relevant</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e89 ">Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e92 ">Collection</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e77 ">
              <p>The system returns conditions only for the products that are maintained in the
                product measure table and for which the measure code is the same in the condition
                search rule and in the product measure table. The system reads condition values only
                for the planning product and the products that are above the planning product in the
                product hierarchy on the specific date.</p>
              <p style="margin-bottom:0;">After the system determines all the valid
                conditions, all the condition values are added and the total value is returned as
                the resultant value for the day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e92 ">Collection</td>

            <td class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d18080e77 ">
              <p>The system returns conditions only for those products that are
                maintained in the account product measure table and for which the measure code is
                the same in the condition search rule and in the account product measure
                table.</p>
              <p>The account and product dimension settings influence condition retrieval
                logic.</p>
              <ul>
                <li>If the account dimension is Bottom Up, then the system reads condition values
                  only for the planning account and the accounts that are above the account in the
                  account hierarchy on the specific date.</li>
                <li>If the account dimension is Exact, then the system reads condition values only
                  for those accounts that are maintained in the account product measure
                  table.</li>
                <li>If the product dimension is Bottom Up, then the system reads condition values
                  from the planning product and the products that are above the planning product
                  in the product hierarchy on the specific date.</li>
                <li>If the product dimension is Exact, then the system reads condition values only
                  for those products that are maintained in the account product measure
                  table.</li>
              </ul>
              <p style="margin-bottom:0;">After the system determines the valid conditions, all the condition values
                are added and the total value is returned as the resultant value for the
                day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e83 ">Exact</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e92 ">Collection</td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e86 ">Exact</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d18080e74 d18080e92 ">Collection</td>

          </tr>
        </tbody>
      </table>