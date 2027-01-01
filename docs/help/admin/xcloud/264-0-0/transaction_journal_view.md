---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 695c24008d19794ace6c0b385d70f585d825a33d69280d76772c367846ce806c
title: Manage Transaction Journal and Loyalty Ledgers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/transaction_journal_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.transaction_journal_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16d7ef7a6113a97db18ee1c0552b12161822ec6ffd0e468dea67d7725b7dfdab
description: Learn how to manage Transaction Journal and Loyalty Ledger records.
products:
  - Loyalty Management
release: "264"
---
# Manage Transaction Journal and Loyalty Ledgers

Learn how to manage Transaction Journal and Loyalty Ledger records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions that have Loyalty Management enabled.</td></tr></tbody></table>

## Delete Records

You can only delete Transaction Journal and Loyalty Ledger records using SOAP API. If you want to delete a transaction journal, you must delete its associated Loyalty Ledger records first. The ledgers associated with a transaction journal aren’t deleted when the transaction journal is deleted. The ledgers aren’t automatically deleted to ensure that the associated member’s points balance and the program’s liability are correctly calculated.

## Manage Lists

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76211e78">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d76211e81">Action</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e78 ">For standard users, the Transaction Journal related list on a Loyalty Program record
              isn't loading.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e81 ">
              <p>The related list doesn't load because the standard user accessing the Loyalty Program
                record doesn't have access to the Transaction Journal records </p>
              <ul>
                <li>If users aren’t required to view Transaction Journal records from the Loyalty Program
                  record, remove the Transaction Journal related list from the Loyalty Program page
                  layout.</li>

                <li>Provide standard users access to the Loyalty Program Member records of members whose
                  related Transaction Journal records you want the user to view. <p>Users automatically have
                    access to the related Transaction Journal records of a member whose record they have
                    access to.</p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e78 ">You want users to experience optimal performance when they open the Transaction
              Journals list view page.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e81 ">
              <p>The user experience is optimal when users view Transaction Journal records by using:</p>
              <ul>
                <li>Recently Viewed list view.</li>
                <li>Custom list views created by admins.<p>Admins can add filters in custom list views to
                    ensure that users can view the most relevant records.</p>
                </li>
              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e78 ">You want users to experience optimal performance when they open the Loyalty Ledger
              list view page.</td>

            <td data-label="Action" class="slds-cell-wrap" style="vertical-align:top;" headers="d76211e81 ">
              <p>The user experience is optimal when users view Loyalty Ledger records by using:</p>
              <ul>
                <li>Recently Viewed list view.</li>
                <li>Custom list views created by admins.<p>Admins can add filters in custom list views to
                    ensure that users can view the most relevant records.</p>
                </li>
              </ul>
            </td>

          </tr>
        </tbody>
      </table>