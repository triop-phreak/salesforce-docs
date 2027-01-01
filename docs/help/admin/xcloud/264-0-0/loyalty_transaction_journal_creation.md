---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: de409b325858096eeafc23853bdec60aee802e64ff6296f255992dd28237a5a4
title: Reduce Event Consumption with Efficient Transaction Journal Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_transaction_journal_creation.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transaction_journal_creation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae8a907d62da93e26ba026ea2241bf4134ae8e0ad26b0e9019ba49d084e70e8c
description: Reduce event consumption in Loyalty Management by creating transaction journals only when they're needed. Turn on Transaction Journal Optimization so eligible processes create transaction journals only when they perform a qualifying action or call a subprocess that creates one. The setting doesn't affect member functionality.
products:
  - Loyalty Management
release: "264"
---
# Reduce Event Consumption with Efficient Transaction Journal Creation

Reduce event consumption in Loyalty Management by creating transaction journals only when they're needed. Turn on Transaction Journal Optimization so eligible processes create transaction journals only when they perform a qualifying action or call a subprocess that creates one. The setting doesn't affect member functionality.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

Each transaction journal with the Accrual or a custom journal type counts as a Loyalty event against your entitlement, so creating fewer journals consumes fewer events. See [Loyalty Events and Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_billable_usage_types.htm&release=264.0.0&type=5 "Loyalty Management licenses grant a set number of event entitlements when your contract is activated. Accrual events and custom events consume those entitlements. Gain real-time visibility into your Loyalty Management event consumption by using Digital Wallet.").

The setting is most useful for real-time processing through the Transaction Journal Execution API when the request body includes transaction details instead of a transaction journal ID. In real-time processing through the Transaction Journal Execution API, the setting applies to the root process and its subprocesses.

In batch processing, and in API requests that include a transaction journal ID in the request body, the root process's transaction journal already exists. Loyalty Management retains it, and the setting affects transaction journal creation only through subprocesses.

- **[How Loyalty Program Processes Create Transaction Journals](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transaction_journal_creation.htm&release=264.0.0&type=5)**  
    By default, Loyalty Management creates a transaction journal each time an eligible process runs. With Transaction Journal Optimization on, Loyalty Management creates transaction journals only when the necessary conditions are met.
- **[Turn on Transaction Journal Optimization](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_transaction_journal_creation.htm&release=264.0.0&type=5)**  
    Turn on Transaction Journal Optimization in Loyalty Management Settings to reduce event consumption.

#### See Also

- [_Salesforce Help_: Loyalty Events](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_billable_usage_types.htm&release=264.0.0&type=5 "Loyalty Management licenses grant a set number of event entitlements when your contract is activated. Accrual events and custom events consume those entitlements. Gain real-time visibility into your Loyalty Management event consumption by using Digital Wallet.")
- [_Salesforce Help_: Process Transaction Journals in Real Time](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_real_time.htm&release=264.0.0&type=5 "The Transaction Journal Execution Business API lets you process transactions in real time as soon as members make a transaction. You can integrate the Connect API with apps that generate transactions for a sale or service.")

## How Loyalty Program Processes Create Transaction Journals

By default, Loyalty Management creates a transaction journal each time an eligible process runs. With Transaction Journal Optimization on, Loyalty Management creates transaction journals only when the necessary conditions are met.

### Eligible Processes and Default Behavior

Processes of these types are eligible processes:

- Transaction Journal
- Credit Points to Members
- Debit Points from Members

By default, Loyalty Management creates a transaction journal each time an eligible process or subprocess runs, even if the run has no effect.

### Behavior with Transaction Journal Optimization On

With Transaction Journal Optimization on, an eligible process creates a transaction journal only when it performs at least one qualifying action or when its immediate subprocess creates a transaction journal. This rule applies at every level of a chain of nested subprocesses.

### Qualifying Actions for Transaction Journal Creation

When the setting is on, Loyalty Management creates a transaction journal only when a loyalty program process performs one of these qualifying actions:

- Credit or debit points
- Issue or redeem vouchers
- Assign badge
- Issue game rewards
- Change member tier
- Update member attribute values. Loyalty Management tracks member attribute values by using engagement attributes or promotion party usage records.
- Create, update, or delete records
- Send email
- Run flow. A Run Flow action always creates a transaction journal, even if the flow doesn't perform a qualifying action.
- Run Program Process, when a subprocess that it calls creates a transaction journal. The process types in the chain also affect the result. See the Chain Evaluation for Run Program Process section.

### Chain Evaluation for Run Program Process

A chain is a process and the nested subprocesses that it calls through Run Program Process. Only eligible processes can create transaction journals. Non-eligible processes don’t create transaction journals and don’t propagate transaction journal creation to the processes above them in the chain. Loyalty Management evaluates processes from the innermost child to its parent to determine which ones create transaction journals.

The table shows the results for each combination of process types across three levels in a chain. L1 is the root process, L2 is the first subprocess, and L3 is the nested subprocess.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:20%">
              <col style="width:40%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26427e246">L1 Process</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26427e249">L2 Process</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26427e252">L3 Process</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26427e255">Transaction Journals Created</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>Each process creates a transaction journal if it performs a qualifying action or
                    if a child subprocess created a transaction journal.</p>
                  <p style="margin-bottom:0;">For example, if L3 performs a qualifying action, transaction journals are created
                    for L3, L2, and L1.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Non-eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L3 (non-eligible): No transaction journal.</p>
                  <p>L2: Transaction journal if L2 performs a qualifying action.</p>
                  <p style="margin-bottom:0;">L1: Transaction journal if L2 created one, or if L1 performs a qualifying
                    action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Non-eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L3: Transaction journal if L3 performs a qualifying action.</p>
                  <p>L2 (non-eligible): No transaction journal; breaks chain propagation.</p>
                  <p style="margin-bottom:0;">L1: Transaction journal if L1 performs a qualifying action (L3's result is
                    blocked by L2).</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Non-eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Non-eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L2 and L3 (non-eligible): No transaction journal.</p>
                  <p style="margin-bottom:0;">L1: Transaction journal if L1 performs a qualifying action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Non-eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L3: Transaction journal if L3 performs a qualifying action.</p>
                  <p>L2: Transaction journal if L3 created one, or if L2 performs a qualifying
                    action.</p>
                  <p style="margin-bottom:0;">L1 (non-eligible): No transaction journal.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Non-eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Non-eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L1 and L3 (non-eligible): No transaction journal.</p>
                  <p style="margin-bottom:0;">L2: Transaction journal if L2 performs a qualifying action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Non-eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Non-eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">
                  <p>L1 and L2 (non-eligible): No transaction journal.</p>
                  <p style="margin-bottom:0;">L3: Transaction journal if L3 performs a qualifying action.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="L1 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e246 ">Non-eligible process</td>

                <td data-label="L2 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e249 ">Non-eligible process</td>

                <td data-label="L3 Process" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e252 ">Non-eligible process</td>

                <td data-label="Transaction Journals Created" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e255 ">No transaction journals created.</td>

              </tr>
            </tbody>
          </table>

## Turn on Transaction Journal Optimization

Turn on Transaction Journal Optimization in Loyalty Management Settings to reduce event consumption.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d26427e477">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e477 ">To turn on Transaction Journal Optimization:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26427e477 ">Loyalty Management permission set</td>

              </tr>
            </tbody>
          </table>

1. From Setup, use the Quick Find box to find and select **Loyalty Management Settings**.
2. Turn on **Transaction Journal Optimization**.