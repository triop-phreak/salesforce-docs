---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 246a13e16872226fba77beee2be7d5aafac4f1100c67ea58d205e092096bb85b
title: Decision Matrices for Commissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_t_decision_matrices_for_commissions_624271.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_t_decision_matrices_for_commissions_624271.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe5244242173f79453a720106d53d85967e03fe70f7725818b7fdd94ff98ad79
description: Decision Matrices give you a way to implement complex rules in a systematic, readable way. To calculate commissions based on something more complex than a fixed percentage rate, you start by setting up Decision Matrices.
products:
  - Insurance
release: "264"
---
# Decision Matrices for Commissions

Decision Matrices give you a way to implement complex rules in a systematic, readable way. To calculate commissions based on something more complex than a fixed percentage rate, you start by setting up Decision Matrices.

Use a flat matrix to have a single rate apply to a given premium. Use a tiered matrix to have different rates apply to each portion of the premium (like 5% for the first $1,000, 10% for the next $4,000, and so on).

Example: With this flat matrix, a $1,500 premium earns a 10% commission ($1,500 x 10% = $150). Premiums of $4,999 or more generate a 15% commission.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e43">
              <p style="margin-bottom:0;">Premium Low</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e49">
              <p style="margin-bottom:0;">Premium High</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e55">
              <p style="margin-bottom:0;">Rate</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e43 ">
              <p style="margin-bottom:0;">0</p>
            </td>

            <td data-label="Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e49 ">
              <p style="margin-bottom:0;">999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e55 ">
              <p style="margin-bottom:0;">7%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e43 ">
              <p style="margin-bottom:0;">1,000</p>
            </td>

            <td data-label="Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e49 ">
              <p style="margin-bottom:0;">1,999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e55 ">
              <p style="margin-bottom:0;">10%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e43 ">
              <p style="margin-bottom:0;">2,000</p>
            </td>

            <td data-label="Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e49 ">
              <p style="margin-bottom:0;">4,999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e55 ">
              <p style="margin-bottom:0;">12%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e43 ">
              <p style="margin-bottom:0;">4,999</p>
            </td>

            <td data-label="Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e49 ">

            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e55 ">
              <p style="margin-bottom:0;">15%</p>
            </td>

          </tr>
        </tbody>
      </table>

Example: With this tiered matrix, the first $999 of a $1,500 premium earns a 5% commission, and the next $501 earns 10%. That's ($999 x 5%) + ($501 x 10%), or $49.95 + $50.10 = $100.05.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e163">
              <p style="margin-bottom:0;">Producer Total Premium Low</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e169">
              <p style="margin-bottom:0;">Producer Total Premium High</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d321865e175">
              <p style="margin-bottom:0;">Rate</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Producer Total Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e163 ">
              <p style="margin-bottom:0;">0</p>
            </td>

            <td data-label="Producer Total Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e169 ">
              <p style="margin-bottom:0;">999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e175 ">
              <p style="margin-bottom:0;">5%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Producer Total Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e163 ">
              <p style="margin-bottom:0;">1,000</p>
            </td>

            <td data-label="Producer Total Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e169 ">
              <p style="margin-bottom:0;">5,999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e175 ">
              <p style="margin-bottom:0;">10%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Producer Total Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e163 ">
              <p style="margin-bottom:0;">6,000</p>
            </td>

            <td data-label="Producer Total Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e169 ">
              <p style="margin-bottom:0;">9,999</p>
            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e175 ">
              <p style="margin-bottom:0;">15%</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Producer Total Premium Low" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e163 ">
              <p style="margin-bottom:0;">10,000</p>
            </td>

            <td data-label="Producer Total Premium High" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e169 ">

            </td>

            <td data-label="Rate" class="slds-cell-wrap" style="vertical-align:top;" headers="d321865e175 ">
              <p style="margin-bottom:0;">20%</p>
            </td>

          </tr>
        </tbody>
      </table>