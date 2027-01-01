---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f593fbea229f2a8faf7527849bc554a2693f824efc75524c853ecd81907156c5
title: Reassign Producer Roles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_role_reassign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_role_reassign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b2feef8a79ae0da6b0fd346da26ca66deab15c28a2cab883c5049c95f43ea67
description: Reassign producer roles to accounts or policies when the original producer is no longer associated with the account.
products:
  - Insurance
release: "264"
---
# Reassign Producer Roles

Reassign producer roles to accounts or policies when the original producer is no longer associated with the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d274650e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e76 ">To reassign producer roles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e76 ">Insurance Commissions Management and Insurance Brokerage User</td>

            </tr>
          </tbody>
        </table>

## Reassign Producer Role to Account

Reassign a producer role for any producer within an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d274650e167">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e167 ">To reassign producer role to account:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e167 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the account page, select the **Producer Role Assignment** related list.
2. Click the action menu for the record that you want to reassign the producer role to, and select **Reassign Producer**.
3. Select the required values and click **Next**.
4. Review the confirmation message and click **Next**.
5. Review the producer role assignment in policies related to the account, and save your changes.
    
    If you have policies for which the commission is already processed, a notification appears stating that the producers can’t be reassigned for those policies.

## Reassign Producer Role to Policy

Reassign a producer role to any producer within a policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d274650e305">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e305 ">To reassign producer role to policy:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d274650e305 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the policy record page, select the **Producer Role Assignment** related list.
2. Click the action menu for the record that you want to reassign the producer role to, and select **Reassign Producer**.
3. Select the required values and click **Done**.
    
    If commission is already processed for the policy for the selected dates, set the Producer Commission Status to a value that was configured as invalid or change the effective date. To reprocess the eligibility, change the associated commission statement line item status to a status that was configured for reprocessing eligibility.