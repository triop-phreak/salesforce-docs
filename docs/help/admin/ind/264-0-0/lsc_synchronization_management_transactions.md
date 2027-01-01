---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52172ffebbdd1fe17870e315505f7486ae5c7a40566dcd15b045016899fd7cf5
title: Manage Sync Transactions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_synchronization_management_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_synchronization_management_transactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73f68325a83d0ffd6776776ea6d16123bae07daf19e4d4fe540ca687027050f8
description: View completed synchronization records and manually update or retry synchronization transactions in the Synchronization Admin Console.
products:
  - Life Sciences
release: "264"
---
# Manage Sync Transactions

View completed synchronization records and manually update or retry synchronization transactions in the Synchronization Admin Console.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53354e64">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53354e64 ">To manage synchronization transaction:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53354e64 ">Life Sciences Commercial Admin</td>

        </tr>
      </tbody>
    </table>

## View Transactions

To view synchronization transactions, from the App Launcher, find and select **Life Sciences Commercial**, and then select **Admin Console**. Select **Synchronization**, and then **Transactions**.

Use the filter options to narrow transaction results. Find specific transactions by viewing either successful or failed transactions, the transaction name, record ID, period, and the user who made the transaction.

## Transaction Statuses

Transactions in the Admin Console have several possible statuses.

 
| Status | Description |
| --- | --- |
| New | The transaction is in the processing queue. |
| In Progress | The transaction is in progress. |
| Retry | The transaction is queued for a subsequent processing attempt. |
| Success | The transaction processed successfully. |
| Failed | The transaction encountered an error and processing failed. |
| Canceled | The transaction was canceled. |
| Waiting | The transaction is waiting. |

A green Success label indicates successful transactions. To update transaction details, select **Edit**. The Edit dropdown menu provides options to view related items and dependencies or add comments regarding the transaction.

A red Failed label indicates failed transactions. To update transaction details, select **Edit**. Select **Ignore** to stop the transaction from being processed again, or **Retry** to attempt processing one more time.