---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92be4dbd19c9b969a86ebbe2be4d662fc296ed5741b9b9e27671653dd7940c3c
title: Manage Policy Lifecycle Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_policy_lifecycle_manage_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_lifecycle_manage_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e6eaaf4b96909e30e9fdfcc147bd5a9062729672f0fa23aca65335ab45431f4
description: Use the policy lifecycle actions to renew, endorse, repurpose, or cancel a policy with minimal data entry.
products:
  - Insurance
release: "264"
---
# Manage Policy Lifecycle Processes

Use the policy lifecycle actions to renew, endorse, repurpose, or cancel a policy with minimal data entry.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d306006e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d306006e71 ">To use policy lifecycle actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d306006e71 ">Context Service Runtime, FSC Insurance, Insurance Brokerage Commission
              Management, Insurance Brokerage Policy Management, Insurance Brokerage User</td>

          </tr>
        </tbody>
      </table>

For an Insurance Policy page to show the appropriate field labels when performing policy lifecycle processes, add the fields to the Insurance Policy object.

Renew an existing insurance policy by using the Renew action.

Create a new insurance policy from an existing one by just adding the new property details using the Endorse action. A new policy with the updated details is created and the existing policy is canceled.

Create a new insurance policy that inherits structure and details from an existing policy using the Repurpose action. Cancel a policy that you no longer want to use using the Cancel action.

1. From the App Launcher, find and select **Insurance Policies**, and then select the policy that you want to renew, endorse, repurpose, or cancel.
2. On the Insurance Policy record page, select an appropriate action.
    - To renew a policy with the same or different carrier, select **Renew** .
    - To endorse a policy, select **Endorse**.
    - To repurpose a policy, select **Repurpose**.
    - To cancel a policy, select **Cancel**.
3. To renew or cancel multiple insurance policies at once, from an account record page, select the insurance policies from list view and select **Renew Policies** or **Cancel Policies**.