---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2a36ca682d0e65125c00703376863275e269dfad8bda480d79f6c00e1fbbcc9
title: Assign Producer Split Arrangement to Policy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_producer_split_assign_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_producer_split_assign_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8caffff4645b706cb5081c5c6d6988ee95018dd3815836ee27085c2349a71889
description: Assign a producer split to an insurance policy either from an account or from outside of an account.
products:
  - Insurance
release: "264"
---
# Assign Producer Split Arrangement to Policy

Assign a producer split to an insurance policy either from an account or from outside of an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293598e76">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e76 ">To assign producer split arrangement to policy:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e76 ">Insurance Commissions Management and Insurance Brokerage User</td>

            </tr>
          </tbody>
        </table>

## Assign Producer Split Arrangement from Account

Assign producer split to an insurance policy from an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293598e167">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e167 ">To assign producer split arrangement from account:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e167 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the policy record page, on the Producer Split Assignment related list, click **Assign New Arrangement**.
2. Click **Assign Producer Split Arrangement from Account**, and click **Next**.
3. In the Assign Producer Split Arrangement from Account window, specify these values.
    
     
    | Field | description |
    | --- | --- |
    | Type | The type of split arrangement. The field is auto-populated if the split arrangement type is defined for the insurance policy. |
    | Line of Business | The type of split arrangement. The field is auto-populated if the split arrangement type is defined for the insurance policy. |
    | Line of Coverage | The line of coverage associated with the producer split arrangement. If the line of business is defined at the policy level, then this field is autopopulated. |
    | Split Arrangement | The split arrangement associated with the policy. |
    | Offset Duration (In Months) | The duration after which the next split arrangement becomes effective or the current split arrangement ends. For example, if the effective date for the first split arrangement is 11/26/2024 and you specify an offset duration of 3 months in the second split arrangement, the end date for the first split arrangement becomes 2/26/2025 and the effective date for the second split arrangement becomes to 2/27/2025. |
    | Effective Date | The date that the producer split arrangement is effective from. |
    | End Date | The end date of the producer split arrangement. |
4. Save your work.
    
    A message confirms that the producer split arrangement is assigned.

## Assign Producer Split Arrangement from Outside of Account

Assign a new producer split to an insurance policy that’s not part of an account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293598e388">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e388 ">To assign producer split arrangement from outside of account:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293598e388 ">Insurance Commissions Management and Insurance Brokerage User</td>

              </tr>
            </tbody>
          </table>

1. From the policy record page, on the Producer Split Assignment related list, click **Assign New Arrangement**.
2. Select **Assign Producer Split Arrangement from Outside of Account**, and click **Next**. Select the required fields.
3. Select the required fields.
    
    Line of Business and Line of Coverage are populated if they’re available for the selected policy.
4. Save your work.
    
    A message confirms that the producer split arrangement has been assigned.