---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 25f7193b558e28f9eb43c6f38f0f2dd558c591d6eeac8176d81d4227f35aad3a
title: Policy Lifecycle Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_brokerage_policy_lifecycle_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_lifecycle_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41c59953416f8738493b3946226b4e09ce61660c97b1849b1f397c9d701f5145
description: Insurance Brokers manually maintain their own data to mirror what's in the carrier system due to lack of integration between the carrier and the broker systems. This manual process can be cumbersome, especially when there's very little difference between an existing Insurance Policy in their system and the new one they are trying to create. The policy lifecycle processes help representatives manage policies efficiently with minimal data entry by providing actions to renew, endorse, repurpose, and cancel policy.
products:
  - Insurance
release: "264"
---
# Policy Lifecycle Processes

Insurance Brokers manually maintain their own data to mirror what's in the carrier system due to lack of integration between the carrier and the broker systems. This manual process can be cumbersome, especially when there's very little difference between an existing Insurance Policy in their system and the new one they are trying to create. The policy lifecycle processes help representatives manage policies efficiently with minimal data entry by providing actions to renew, endorse, repurpose, and cancel policy.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions where Financial Service Cloud and Insurance Brokerage are enabled</td></tr></tbody></table>

Watch this video to learn how to manage the policy lifecycle in Insurance Brokerage.

If you aren't able to watch the video in full screen, open the video in a new tab: [![Watch video](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/resources-global/_corporate/images/play_btn.png) Brokerage Policy Lifecycle Management](https://salesforce.vidyard.com/watch/TaUNsM4T2Jjo9Ky4Li6BMY).

The InsBrokeragePolicyContext context definition is a standard context definition used to retrieve and manage policy data for Insurance Brokerage policy operations and services. This context definition is shipped out of the box and includes default fields for each action. You can update these fields to display or extend this definition according to your business requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d238580e79">Action</th>
        <th class="slds-cell-wrap" scope="col" id="d238580e82">Fields</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Action" headers="d238580e79">
          <p>Renew </p>
        </td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d238580e82">
          <p>Name, Name Insured, Writing Carrier Account, Status, Effective From Date, Billing
            Carrier Account, Effective To Date, Actual Renewal Date, Line Of Business, Line Of
            Coverage, Premium Frequency, Renewed Policy, Underwriting Entity</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Action" headers="d238580e79">
          <p>Endorse</p>
        </td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d238580e82">
          <p>Name, NameInsured, Writing Carrier Account, Status, Effective From Date, Billing
            Carrier Account, Effective To Date, Actual Renewal Date, Line Of Business, Line Of
            Coverage, Premium Frequency, Underwriting Entity</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Action" headers="d238580e79">
          <p>Repurpose</p>
        </td>
        <td class="slds-cell-wrap" data-label="Fields" headers="d238580e82">
          <p>Name, NameInsured, Writing Carrier Account, Status, Effective From Date, Billing
            Carrier Account, Effective To Date, Actual Renewal Date, Line Of Business, Line Of
            Coverage, Premium Frequency, Underwriting Entity</p>
        </td>
      </tr>
    </tbody></table>

- **[Create Custom Context Definition and Mapping](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_create_custom_defintion_mapping.htm&release=264.0.0&type=5)**  
    Customise the InsBrokeragePolicyContext context definition to meet your business requirements.
- **[Manage Policy Lifecycle Processes](https://help.salesforce.com/s/articleView?id=ind.insurance_brokerage_policy_lifecycle_manage_processes.htm&release=264.0.0&type=5)**  
    Use the policy lifecycle actions to renew, endorse, repurpose, or cancel a policy with minimal data entry.