---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8773406d8a37de070436df170789e0af1185834e959269fbf946bd10ff644cdd
title: Assign Producer Role to a Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_role_assign_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_role_assign_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d08112ad7ff9be207583a27c41c5f10f7d444a79552ce31051b237200ab52834
description: Assign a role to producers at policy level either from an account record or outside of an account.
products:
  - Insurance
release: "264"
---
# Assign Producer Role to a Policy

Assign a role to producers at policy level either from an account record or outside of an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320219e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e76 ">To assign producer role to a policy:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e76 ">Insurance Commissions Management and Insurance Brokerage User</td>

            </tr>
          </tbody>
        </table>

## Assign Producer Role from Account

Assign a role to producers at policy level from an account record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320219e167">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e167 ">To assign producer role from account:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e167 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the App Launcher, find and select **Insurance Policies**, and then select the policy for which you want to assign the producer role.
2. From an Insurance policy record page, on the Producer Role Assignment related list, click **Assign New Role**.
3. Select **Assign Producer Roles from Account**.
    
    If line of business (LOB) data is available at the policy level, then the producer roles that appear are filtered on the basis of LOB. Otherwise, all the producer roles created at the account level appear.
4. Review the records and clear the selection for the producer records that you don't want for policies.
5. Save your work.
    
    A message confirms that the producer role has been assigned.

## Assign Producer Role From Outside of Account

Assign a producer role that’s not part of the account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d320219e305">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e305 ">To assign producer role from outside of account:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d320219e305 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From a policy record page, on the Producer Role Assignment related list, click **Assign New Role**.
2. Select **Assign Producer Roles from Outside Of Account**.
3. Select the required values and save your work.
    
    A message appears stating that the producer role has been assigned.