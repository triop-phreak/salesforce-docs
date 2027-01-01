---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48c45ca7e689f1efb5c4b38da95afc39a14aa26f09030c76cbdd845b6c4a8a73
title: Known Issues & Restrictions - Italy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_fiscalization_known_issues_and_rstrictions_italy.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_fiscalization_known_issues_and_rstrictions_italy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 843c8998d7f2253ed5cf6130a78caa8f11eff8aee4ae2a8d37a9bd2b0a602c68
description: Understand the limitations in Point of Sale for printing receipts in offline mode, including different order scenarios and restrictions.
products:
  - Commerce
release: "264"
---
# Known Issues & Restrictions - Italy

Understand the limitations in Point of Sale for printing receipts in offline mode, including different order scenarios and restrictions.

## Print Receipt Limitations in Offline Mode

The table outlines the limitations regarding printing receipts in offline mode, categorized by different scenarios:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d257076e46">Case #</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d257076e49">Steps</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d257076e52">Sale Order Receipt</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d257076e55">Return Order Receipt</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Case #" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e46 ">1</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e49 ">
              <ul>
                <li>ONLINE - Order placed</li>

                <li>OFFLINE - Order returned</li>

              </ul>
            </td>

            <td data-label="Sale Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e52 ">Will work as expected</td>

            <td data-label="Return Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e55 ">A nonfiscal receipt will be printed</td>

          </tr>
          <tr class="">
            <td data-label="Case #" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e46 ">2</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e49 ">
              <ul>
                <li>ONLINE - Order placed</li>

                <li>OFFLINE - Order synced</li>

              </ul>
            </td>

            <td data-label="Sale Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e52 ">Will work as expected</td>

            <td data-label="Return Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e55 ">A nonfiscal receipt will be printed</td>

          </tr>
          <tr class="">
            <td data-label="Case #" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e46 ">3</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e49 ">
              <ul>
                <li>OFFLINE - Order placed</li>

                <li>ONLINE - Order returned</li>

              </ul>
            </td>

            <td data-label="Sale Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e52 ">Will work as expected</td>

            <td data-label="Return Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e55 ">Will work as expected</td>

          </tr>
          <tr class="">
            <td data-label="Case #" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e46 ">4</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e49 ">
              <ul>
                <li>OFFLINE - Order placed</li>

                <li>OFFLINE - Order returned</li>

              </ul>
            </td>

            <td data-label="Sale Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e52 ">Will work as expected</td>

            <td data-label="Return Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e55 ">A non-fiscal receipt will be printed</td>

          </tr>
          <tr class="">
            <td data-label="Case #" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e46 ">5</td>

            <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e49 ">
              <ul>
                <li>OFFLINE - Order placed</li>

                <li>ONLINE - Order synced</li>

                <li>OFFLINE - Order returned.</li>

              </ul>
            </td>

            <td data-label="Sale Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e52 ">Same as Case # 1</td>

            <td data-label="Return Order Receipt" class="slds-cell-wrap" style="vertical-align:top;" headers="d257076e55 ">Same as Case # 1</td>

          </tr>
        </tbody>
      </table>

## Other Limitations

- Exchange Transactions in Italy: Due to printer limitations, Exchange transactions are not supported in Italy.
- Multi-Tender Order Refunds: Multitender order refunds are only supported on app versions 9.5.1 or greater. For app versions below this, multitender order refunds can't be fiscalized due to printer limitations.
- Transaction Rollback: If a print receipt fails for any reason, the app doesn't cancel or roll back the transaction.
- Fiscal Printers and Connectivity: Fiscal printers can only be connected using an IP address and operate in a 1:1 print topology.
- Print Receipts Template: You can't change receipts with Fiscal Italy printers. You can change the receipts in Point of Sale CMS (**App Config > Modules > POS > Receipt Configuration**).
- Reprinted Receipts: Reprinted receipts are generated directly by the printer, and the POS app doesn't control the data printed on reprints. As a result, barcodes or QR codes aren't printed on reprints.
- X/Z Report on Reprinted Receipts: If X or Z reports are printed more than once, the subsequent order may include these reports on the reprinted receipts for those orders.
- SKU Gift Receipts: SKU gift receipts are not supported with fiscal printers.
- Logo Placement: The logo will be printed at the bottom of the fiscal receipt.