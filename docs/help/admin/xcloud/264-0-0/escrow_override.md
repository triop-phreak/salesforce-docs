---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a631745f87493dc2844e38cb18cb58c4c30b15bd7bdab9fe16e29a281c77cf
title: Override the Escrow Date for Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/escrow_override.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.escrow_override.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33853fc05b32707a6b820672462cdf3c69ffcc44504d31f03c4a4360d978b6d3
description: You can ignore or reduce the escrow period for transactions if necessary. For example, you can choose to override the escrow period for specific products or services.
products:
  - Loyalty Management
release: "264"
---
# Override the Escrow Date for Transactions

You can ignore or reduce the escrow period for transactions if necessary. For example, you can choose to override the escrow period for specific products or services.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

To reduce the escrow period for a transaction, enter the date to roll over the points in the Escrow Points Credit Date field of the Transaction Journal record. On the escrow points credit date, points are automatically rolled over from the associated member's escrow points balance to their points balance.

To remove the escrow period for a transaction, ensure that the dates specified in the Activity Date and Escrow Points Credit Date fields of the Transaction Journal record are the same. On the escrow points credit date, points are automatically credited to the associated member's points balance but the points aren't credited to the member's escrow points balance.

To automatically roll over points from the member's escrow points balance to their points balance, use the Roll Over Escrow Points to Members Data Processing Engine template definition. If a transaction's escrow points credit date is same as the activity date, the definition automatically credits points to the member's points balance.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A loyalty program has an escrow period of 15 days for most products. There’s no escrow period for the Level X product. For the Super Kicks product, the escrow period is 10 days. Members are awarded 750 points for purchasing Level X and 500 points for purchasing Super Kicks.

On March 1, 2023, a new member purchases Super Kicks and Level X. Here are the details of the two transactions journals that are created and the member's balances.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
              <col style="width:16.666666666666664%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e81">Transaction Journal Number</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e83">Associated product</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e85">Activity Date</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e87">Escrow Points Credit Date</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e89">Escrow points Balance</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e91">Points balance</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Transaction Journal Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e81 ">1</td>
                <td data-label="Associated product" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e83 ">Level X</td>
                <td data-label="Activity Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e85 ">March 1, 2023</td>
                <td data-label="Escrow Points Credit Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e87 ">March 1, 2023</td>
                <td data-label="Escrow points Balance" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d70110e89 ">0</td>
                <td data-label="Points balance" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d70110e91 ">0</td>
              </tr>
              <tr class="">
                <td data-label="Transaction Journal Number" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e81 ">2</td>
                <td data-label="Associated product" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e83 ">Super Kicks</td>
                <td data-label="Activity Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e85 ">March 1, 2023</td>
                <td data-label="Escrow Points Credit Date" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e87 ">March 10, 2023</td>
              </tr>
            </tbody>
          </table>

Here are the updated balances of the member after both transactions are processed and the Roll Over Escrow Points to Members definition is run on March 1, 2023.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
              <col style="width:33.33333333333333%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e125">Escrow Points Balance</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e127">Points Balance</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70110e129">Details</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Escrow Points Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e125 ">500</td>
                <td data-label="Points Balance" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e127 ">750</td>
                <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d70110e129 ">
                  <ul>
                    <li>For the transaction journal associated with Level X, 750 points are credited to the
                      member's points balance.</li>
                    <li>For the transaction journal associated with Super Kicks, 500 points are credited to the
                      member's escrow points balance.</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>

Here are the updated balances of the member after the Roll Over Escrow Points to Members definition is run on March 10, 2023.

  
| Escrow Points Balance | Points Balance | Details |
| --- | --- | --- |
| 0 | 1,250 | For the transaction journal associated with Super Kicks, points are rolled over from the escrow points balance to the points balance. |

#### See Also

- [_Salesforce Help_: Roll Over Escrow Points to Members](https://help.salesforce.com/s/articleView?id=xcloud.escrow_rollover_dpe.htm&release=264.0.0&type=5 "The Roll Over Escrow Points to Members template definition automates the process of moving members' points in escrow to the members' points balance. This definition rolls over the points for all the currencies associated with a loyalty program.")
- [_Loyalty Management Developer Guide_: TransactionJournal](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/sforce_api_objects_transactionjournal.htm)