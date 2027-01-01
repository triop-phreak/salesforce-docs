---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2166a5f6b9121b4e66282b101c7496a64604e0445bc18ea3a5ee44bc5c3e8763
title: Trigger Policy Lifecycle Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/ins_brokerage_billing_trigger_policy_lifecycle_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_trigger_policy_lifecycle_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ce2c1c686f73f34e34490a09a44e31e1bbf334a9eef3602edcbc24a1c3bdef3
description: Use the policy lifecycle actions to manage policy issuance, endorsements, renewals, cancellations, and repurposing, while ensuring accurate transaction and billing record generation.
products:
  - Insurance
release: "264"
---
# Trigger Policy Lifecycle Processes

Use the policy lifecycle actions to manage policy issuance, endorsements, renewals, cancellations, and repurposing, while ensuring accurate transaction and billing record generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Insurance Brokerage is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d368226e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368226e70 ">To trigger policy lifecycle processes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368226e70 ">Context Service Runtime, FSC Insurance, Insurance Brokerage Foundation, Insurance
              Brokerage Policy Management, Insurance Brokerage Policy Management User Advanced, and
              Salesforce Pricing Run Time User </td>

          </tr>
        </tbody>
      </table>

1. To issue a policy, open the policy that’s in a draft stage (Draft New, Draft Renew, Draft Endorse, or no status), and click **Issue Policy**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note For Agency Billing, model all taxes and fees using surcharges instead of standard tax or fee fields. This supports multiple taxes and fees on the same policy component and ensures that billing and transaction breakdowns are generated correctly. Standard premium fields continue to work for commission calculations.
    
    After you issue a policy, the system automatically creates an Insurance Policy Transaction to represent the issuance event and generates transaction details that break down premiums, taxes, fees, and commissions across the policy hierarchy. Transaction details are generated across the policy hierarchy. The most granular breakdown occurs at terminal (leaf) components, such as coverages and their associated surcharges, while parent components reflect aggregated amounts. Premium amounts come from asset and coverage standard premiums, while taxes and fees are generated only from surcharges. These records reflect the full financial impact of the issued policy and are used for billing. If the lifecycle process fails, the action is rolled back. Upon successful completion of the Issuance lifecycle process, the Issue action is removed/ disabled for the policy to prevent re-issuance.
2. To create an endorsement, open an issued policy and click Endorse. Enter the endorsement effective date in the endorsement modal and save your changes. This action creates a draft policy version that represents the policy undergoing endorsement.
    
    For details about how endorsements are handled using policy versioning, see Policy Endorsements and Versioning.
3. To generate the next policy term, open the original issued policy and click **Renew**. The system creates a draft renewal version representing the next term.
    
    For information on all the things that Renew API does, see Renew API and Bulk Renew API.
4. To finish the renewal, open the renewal draft and click **Issue Policy**. This action issues the policy for the new term and creates the Issuance transaction for the renewed policy.
    
    - For information on renewing a single policy, see [Renew API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_brokerage_renew_policy.htm).
    - For information on renewing policies in bulk, see [Bulk Renew API](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/connect_resources_brokerage_bulk_renew_policy.htm).
5. To cancel a policy, open the original issued policy and click **Cancel**. Enter the cancellation date and confirm. The system identifies impacted versions, prorates those, and generates a cancellation transaction.
6. To create a new insurance policy that inherits structure and details from an existing policy, open any policy version and click **Repurpose**. Update the details and save the new policy.

- **[Objects Copied by Policy Lifecycle Actions](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_objects_copied_by_policy_lifecycle_actions.htm&release=264.0.0&type=5)**  
    When you trigger a policy lifecycle action such as Renew, Endorse, or Repurpose, the system creates a new policy-related record set by copying specific entities from the source policy. The set of copied entities depends on the action you choose.
- **[Issue a policy](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_issue_a_policy.htm&release=264.0.0&type=5)**  
    Complete policy issuance by validating the policy structure, issuing the policy, and generating financial transactions for billing.
- **[Policy Endorsements and Versioning](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_policy_endorsements_and_versioning.htm&release=264.0.0&type=5)**  
    An endorsement represents a midterm change to an issued insurance policy. Endorsements are handled by versioning the policy, allowing the system to preserve the policy state before and after the change.
- **[Policy Cancellation](https://help.salesforce.com/s/articleView?id=ind.ins_brokerage_billing_policy_cancellation.htm&release=264.0.0&type=5)**  
    Cancel an issued policy to end coverage before the policy expiration date and generate financial transactions for billing.
- **[Policy Reinstatement](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_reinstatement.htm&release=264.0.0&type=5)**  
    Reinstatement restores a previously canceled insurance policy and resumes the policy, including all associated components, from a specified date within the original policy term. Reinstatements are handled by creating a new policy version, allowing the system to preserve the policy state before cancellation and after reinstatement.