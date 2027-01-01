---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d93b3d76e373482f102b03f27f38ef39e6f63e4215f6098c2ed2d5ceb119f8ba
title: Condition Search for First Hit Search Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_condition_search_hierarchies_first_hit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_condition_search_hierarchies_first_hit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b37f21ebabd2b074b957142f4f6ec63134ed50e96ee800f4a5ceac54e6ed0edc
description: Understand the conditions returned for different combinations of account and product dimensions when the search type is set to First_Hit.
products:
  - Consumer Goods
release: "264"
---
# Condition Search for First Hit Search Type

Understand the conditions returned for different combinations of account and product dimensions when the search type is set to First\_Hit.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="4" style="vertical-align:top;" id="d109042e74">Condition Search Rule Configuration</th>
            <th scope="col" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" id="d109042e77">Conditions Returned For</th>
          </tr>
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109042e83">Product Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109042e86">Account Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109042e89">Condition Anchor</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109042e92">Search Type</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e86 ">Not_Relevant</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e89 ">Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e92 ">First_Hit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e77 ">
              <p>The system returns conditions only for those products that are maintained in
                the product measure table and for which the measure code is the same for the
                condition search rule and in the product measure table. The system reads condition
                values only for the planning product level and the products that are above the
                planning product in the product hierarchy on the specific date.</p>
              <p style="margin-bottom:0;">After the system
                determines the valid conditions, condition values based on the rating of condition
                records are returned. The system adds only the condition values that have the same
                timeframe and rating, and returns the total value as the resultant value for the
                day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e83 ">Not_Relevant</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e89 ">Account</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e92 ">First_Hit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e77 ">
              <p>The system returns conditions only for those accounts that are maintained in
                the account measure table and for which the measure code is the same in the
                condition search rule and in the account measure table. The system reads condition
                values only for the planning account and the accounts that are above the planning
                account in the account hierarchy on the specific date.</p>
              <p style="margin-bottom:0;">After the system determines
                the valid conditions, condition values based on the rating of condition records
                are returned. The system adds only those condition values that have the same
                timeframe and rating, and returns the total value as the resultant value for the
                day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e86 ">Exact</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e92 ">First_Hit</td>

            <td class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d109042e77 ">
              <p>The system returns conditions only for those products that are
                maintained in the account product measure table and for which the measure code is
                the same in the condition search rule and in the account product measure
                table.</p>
              <p>The account and product dimension settings influence the condition
                retrieval logic.</p>
              <ul>
                <li>If the account dimension is Exact, then the system reads condition values only
                  for those accounts that are maintained in the account product measure
                  table.</li>
                <li>If the account dimension is Bottom Up, then the system reads condition values
                  from the planning account and the accounts that are above the planning account
                  in the account hierarchy on the specific date.</li>
                <li>If the product dimension is Exact, then the system reads condition values only
                  for those products that are maintained in the account product measure
                  table.</li>
                <li>If the product dimension is Bottom Up, then the system reads condition values
                  from the planning product and the products that are above the planning product
                  in the product hierarchy on the specific date.</li>
              </ul>
              <p style="margin-bottom:0;">After the system determines the valid condition, condition values based on
                the rating of condition records are returned. The system adds only those condition
                values that have the same timeframe and rating, and returns the total value as the
                resultant value for the day.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e83 ">Exact</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e92 ">First_Hit</td>

          </tr>
          <tr class="">
            <td data-label="Product Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e83 ">Bottom_Up</td>

            <td data-label="Account Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e86 ">Bottom_Up</td>

            <td data-label="Condition Anchor" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e89 ">Account_Product</td>

            <td data-label="Search Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e74 d109042e92 ">First_Hit</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109042e77 ">
              <p>The system returns conditions only for those accounts and products that are
                maintained in the account product measure table and for which the measure code is
                the same in the condition search rule and in the account product measure
                table.</p>
              <div>
                <p>After the system determines the valid conditions, ratings of condition
                  records and the dimension priority of condition search rules are used to return
                  condition values.</p>
                <ul>
                  <li>If the Dimension Priority is Account &gt; Product, then the system initiates
                    the search at the record for which the promoted product ID is the product ID
                    of the record maintained in the account product measure table. The system
                    checks the complete product hierarchy to find the valid conditions, and then
                    moves to the level above the planning account in the account hierarchy.</li>
                  <li>If the Dimension Priority is Product &gt; Account, then the system initiates
                    the search at the record for which the promoted account ID = account ID of the
                    record maintained in the account product measure table. The system checks the
                    complete account hierarchy to find all the valid conditions, and then moves to
                    the level above the promoted product in the product hierarchy.</li>
                </ul>
              </div>
              <p style="margin-bottom:0;">When checking the product and account hierarchies, the system returns
                the condition with the best rating as the resultant condition value for the day.
                If multiple conditions are anchored to the same combination of measure code,
                product, and account with overlapping timeframes, then the system adds the values
                of all the valid overlapping conditions and returns the resultant condition value
                for each day of the requested time.</p>
            </td>

          </tr>
        </tbody>
      </table>