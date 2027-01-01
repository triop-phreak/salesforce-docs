---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad0209cb1d431f036988b6d880c2387d52f5502048227b86740fae5f6752d9a
title: Price Protection Warnings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pp_warnings.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pp_warnings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e6540cd61f813b6a23d36ad025a336c0c00bcb41177917f9fedcd9499e6d53d
description: Price protection warnings automatically flag potential issues with claims by checking ledger statuses, transaction dates, reconciliation (PIIR) status, and pending ship and debit claims. These warnings require no setup. To clear a warning, resolve the underlying issue, and rerun the DPE. The updated status appears on a page refresh.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Price Protection Warnings

Price protection warnings automatically flag potential issues with claims by checking ledger statuses, transaction dates, reconciliation (PIIR) status, and pending ship and debit claims. These warnings require no setup. To clear a warning, resolve the underlying issue, and rerun the DPE. The updated status appears on a page refresh.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Price Protection Warning Details">
      <caption>Price Protection Warning Details</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21953e39">Warning Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d21953e42">Occurs When</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Warning Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e39 ">On-Hold Warning</td>

          <td data-label="Occurs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e42 ">
            <ul>
              <li>A ledger for on-hand or in-transit stock exists in the PUI with a transaction
                date earlier than the price change effective date.</li>

              <li>The ledger is in On-Hold status.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Warning Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e39 ">Pending Ship and Debit Claim Warning</td>

          <td data-label="Occurs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e42 ">
            <ul>
              <li>A PUI ledger (for on-hand or in-transit stock) exists with a transaction date
                earlier than the price change effective date.</li>

              <li>The ledger has a rebate claim attached that is in the System Processed
                state.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Warning Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e39 ">Reconciliation Warning</td>

          <td data-label="Occurs When" class="slds-cell-wrap" style="vertical-align:top;" headers="d21953e42 ">
            <ul>
              <li>A PUI linked to a PPE Line Item (PPELI) is also linked in the PIIR object
                through a traceability record (PIIRT).</li>

              <li>The PIIRT is associated with a PIIR in In-Progress status, with a reported date
                earlier than the price change effective date.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>