---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edce11b55e59bea34bb0bd1c2f969589fe21d39b19de0f807b0e1d756eafd18a
title: Gift Commitment and Transaction Categories in Fundraising Intelligence in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_gift_commitment_and_transaction_categories_in_fundraising_intelligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_gift_commitment_and_transaction_categories_in_fundraising_intelligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4700af30e26cef084c0bf976acc983d889077d81ae7dfaa22184ab37c045b83c
description: In Fundraising Intelligence, categorizing gift transactions and donors is essential for effective fundraising analysis. Gift transactions and donors are classified into three categories based on their relationship to other records in the Nonprofit Cloud data model.
products:
  - Nonprofit
release: "264"
---
# Gift Commitment and Transaction Categories in Fundraising Intelligence in Nonprofit

In Fundraising Intelligence, categorizing gift transactions and donors is essential for effective fundraising analysis. Gift transactions and donors are classified into three categories based on their relationship to other records in the Nonprofit Cloud data model.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
        <col style="width:25%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="3" style="vertical-align:top;" id="d35616e45">When the Gift Transaction is Associated
            to</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35616e48">Transaction Type Assigned</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 "><strong>Gift Commitment</strong></td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 "><strong>Opportunity</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 "><strong>Campaign</strong></td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">—</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Major Donor</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Mass Market</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Major Donor and Mass Market</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Mass Market</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">Yes</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Mass Market</td>

        </tr>
        <tr class="">
          <td data-label="When the Gift Transaction is Associated to" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td data-label="Transaction Type Assigned" class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e45 ">No</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35616e48 ">Mass Market</td>

        </tr>
      </tbody>
    </table>

The table summarizes how gift transactions are classified across the transaction categories.

This categorization is used to calculate key metrics presented in fundraising dashboards. It helps identify high-potential donors, tailor engagement strategies, and develop outreach efforts for mass market gifts.