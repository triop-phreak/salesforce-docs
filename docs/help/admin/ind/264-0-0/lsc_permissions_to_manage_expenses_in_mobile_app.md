---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7363c875199e4b1233d1c7cb0aa12473b1aaf42c601ddf8dd26490e322d0f6f
title: Permissions to Manage Expenses in the Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_permissions_to_manage_expenses_in_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_permissions_to_manage_expenses_in_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 61ec082ed09fe773a45ac11dd07d507bf58d504616c08606da2244c2259c9d24
description: Make sure your admins and users with the Field Sales Representative, Key Account Manager, and Field Medical profiles have the right object and field permissions to manage visit expenses from the Life Sciences Cloud mobile app.
products:
  - Life Sciences
release: "264"
---
# Permissions to Manage Expenses in the Mobile App

Make sure your admins and users with the Field Sales Representative, Key Account Manager, and Field Medical profiles have the right object and field permissions to manage visit expenses from the Life Sciences Cloud mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Required Object Permissions

 
| Object | Permission |
| --- | --- |
| Expense | Read/Write |
| ExpenseParticipant | Read/Write |
| ExpenseReport | Read/Write |
| ExpenseReportEntry | Read/Write |
| ExpenseType | Read/Write |

## Required Field Permission

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196177e145">Object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196177e148">field</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196177e151">permission</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="18" style="vertical-align:top;" headers="d196177e145 ">Expense</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Amount</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Comments</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CurrencyIsoCode</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Description</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseNumber</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseOriginId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseSystemIntegrationError</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseSystemIntegrationStatus</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">OwnerId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">RelatedExpenseTypeId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemIdentifier</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemName</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">AccountId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">TransactionDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d196177e145 ">ExpenseReport</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CurrencyIsoCode</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Description</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseReportNumber</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseSystemIntegrationError</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseSystemIntegrationStatus</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemIdentifier</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemName</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Status</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Title</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="12" style="vertical-align:top;" headers="d196177e145 ">ExpenseReportEntry</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Amount</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CurrencyIsoCode</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseReportId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseReportEntryNumber</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseType</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Title</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">TransactionDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d196177e145 ">ExpenseType</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Description</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">EffectiveEndDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">EffectiveStartDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseAvailabilityType</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseSystemPaymentType</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Name</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">OwnerId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemIdentifier</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">SourceSystemName</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">TypeCode</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="Object" class="slds-cell-wrap" rowspan="11" style="vertical-align:top;" headers="d196177e145 ">ExpenseParticipant</td>

            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Amount</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">CreatedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseAttendeeType</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ExpenseParticipantType</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedById</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">LastModifiedDate</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">Name</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">ParticipantId</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">
              <ul>
                <li>Read Access</li>

                <li>Edit Access</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="field" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e148 ">PrvdExpenseSystemIdentifier</td>

            <td data-label="permission" class="slds-cell-wrap" style="vertical-align:top;" headers="d196177e151 ">Read Access</td>

          </tr>
        </tbody>
      </table>