---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7523951657cbe02a66528e98a71f5dbaa7beaf19a4a03260466bd5d6f75e41a
title: Compliance Policies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/business_compliance_suite_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58db1fefa35a13ce35d81e13de41d7f7d4cf1ff2d191689ec95ccee8c8d50675
description: Help your organization stay current with compliance standards by streamlining the management of compliance policies. Compliance officers can now establish and revise policies for different business functions to adhere to applicable laws, regulations, and their updates. Address any gaps in compliance policy coverage and provide control and business process owners with access to the most recent updates.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Compliance Policies

Help your organization stay current with compliance standards by streamlining the management of compliance policies. Compliance officers can now establish and revise policies for different business functions to adhere to applicable laws, regulations, and their updates. Address any gaps in compliance policy coverage and provide control and business process owners with access to the most recent updates.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Industry Clouds, Sales Cloud, Service Cloud <a href="https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Process Compliance Navigator.">View editions availability</a>.</td></tr></tbody></table>

Carefully handle the lifecycle of compliance policy versions and clause versions. By understanding the permitted status transitions, compliance officers can strategically plan and smoothly carry out policy updates, reviews, and retirements.

Here are the possible status values, the number of valid records, and transitions for Compliance Policy Version and Compliance Policy Clause Version Record:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
        <col style="width:33.33333333333333%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3871e73">Status</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3871e76">Valid Records</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d3871e79">Possible Transitions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e73 ">Draft</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e76 ">Multiple compliance policy version records for a compliance policy and compliance
            policy clause version records for a compliance policy clause exist in draft
            state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e79 "><a name="business_compliance_suite_policies__ul_jhf_vg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_policies__ul_jhf_vg5_zdc">
              <li>Draft to Published</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e73 ">Published</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e76 ">One compliance policy version record for a compliance policy and compliance
            policy clause version record for a compliance policy clause exist in published
            state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e79 "><a name="business_compliance_suite_policies__ul_e3z_sg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_policies__ul_e3z_sg5_zdc">
              <li>Published to Draft</li>

              <li>Published to Active</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e73 ">Active</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e76 ">One compliance policy version record for a compliance policy and compliance
            policy clause version record for a compliance policy clause exist in active
            state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e79 "><a name="business_compliance_suite_policies__ul_tgy_wg5_zdc"><!-- --></a>
            <ul id="business_compliance_suite_policies__ul_tgy_wg5_zdc">
              <li>Active to Retired</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Status" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e73 ">Retired</td>

          <td data-label="Valid Records" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e76 ">Multiple compliance policy version records for a compliance policy and compliance
            policy clause version records for a compliance policy clause can exist in retired
            state.</td>

          <td data-label="Possible Transitions" class="slds-cell-wrap" style="vertical-align:top;" headers="d3871e79 ">NA</td>

        </tr>
      </tbody>
    </table>

![Understanding Compliance Policy Management for New Policies and Updates](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-business_compliance_suite-264-0-0-production-enus/bad6cbd7-ce7a-4c6b-b683-769c72c9cf72/images/icon_example.png)

Understanding Compliance Policy Management for New Policies and Updates

To understand how compliance policies and their clauses are managed over time, let’s consider two primary scenarios: introducing a new policy and updating an existing one.

- Introduction of a New Compliance Policy:
    
    On Day 0, a policy manager introduces a new policy, CmpPlcyA, in response to a significant regulatory change. This policy includes about 100 clauses outlining the specific requirements and conditions.
    
    As a compliance officer, the first step is to create a record for the new policy. This action generates a version, CmpPlcyA\_V1, in the Compliance Policy Versions record list.
    
    In the Compliance Policy Clauses record list, the compliance officer creates all the clauses for CmpPlcyA: "CmpPlcyAC1", "CmpPlcyAC2", "CmpPlcyAC3", and so on, i. Creating these clauses generates clause version records as "CmpPlcyAC1\_V1", "CmpPlcyAC2\_V1", "CmpPlcyAC3\_V1", and so on, ensuring that the initial state of the policy and its clauses is well-documented.
    
    After mapping the clause version records to CmpPlcyA\_V1, the final step is to publish and activate the policy version to enforce the policy across the company.
- Amendment of an Existing Compliance Policy:
    
    Fast forward to Day 1500, and the policy manager modifies certain conditions in CmpPlcyA due to a regulatory update.
    
    A compliance officer clones the existing version, CmpPlcyA\_V1, to create a new version, CmpPlcyA\_V2. The cloned compliance policy version, CmpPlcyA\_V2, retains all the mappings associated with the compliance policy clause versions from the existing version, CmpPlcyA\_V1. Next, the officer incorporates all the updates specified in the amendment into CmpPlcyA\_V2.
    
    The compliance officer identifies the affected clauses. In this example, out of 100 clauses, 10 clauses have changed, 2 clauses have been removed, and 3 new clauses have been added. To manage the updates for:
    
    - Changed Clauses: The compliance officer clones the clause versions of the 10 affected clauses and maps them to CmpPlcyA\_V2.
    - Removed Clauses: The compliance officer removes the mapping of the 2 removed clause versions from CmpPlcyA\_V2, ensuring they're no longer part of the new regulation version.
    - New Clauses: The compliance officer creates new policy clauses for the 3 newly added clauses. These new clauses automatically generate their clause version records and are then mapped to CmpPlcyA\_V2.After adding the updates, the compliance officer retires the previously active policy version and then publishes and activates the new policy version as the effective date approaches.

By using the methodical approach, compliance officers make sure that the compliance policies in place are always aligned with the latest regulatory requirements and organizational needs.

- **[Create Compliance Policies and Associate Them with Business Operations Processes](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_creation.htm&release=264.0.0&type=5)**  
    Maintain up-to-date compliance standards by optimizing policy management, reducing risks, and enhancing regulatory adherence. Compliance officers can define and update policies to align with laws and regulations, ensuring thorough coverage and accuracy. Associate policies to business operations processes and activate the policies and their clauses on the effective date for seamless compliance and efficiency.
- **[Manage Updates in Compliance Policies](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_manage_policy_updates.htm&release=264.0.0&type=5)**  
    Manage policy updates for new regulation amendments. Start by cloning the latest version of the policy for changes and entering the effective date and other details. Clone the policy version and policy clause version records for clauses that have changed and create version records for new policy clauses. Compliance officers map the clause versions to the policy version and regulation clause version. Remove mappings for clause versions that aren't relevant anymore. When all changes are made, approve and publish the updated policy version and new clause versions. As the effective date approaches, retire the old policy version and activate the new one.
- **[Activate a Published Compliance Policy Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_activate_policy_version.htm&release=264.0.0&type=5)**  
    Compliance officers can activate a published compliance policy version on its effective date and ensure adherence to updated regulations. Activating the policy version also activates the associated policy clause versions, ensuring that all relevant policy updates and clauses are enforced from the specified date.
- **[Retire a Compliance Policy Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_retire_policy_version.htm&release=264.0.0&type=5)**  
    Retire a compliance policy version when it's no longer in effect or a new version is published. Compliance officers can retire outdated policy versions and policy clause versions from their respective record pages. When a compliance policy version and clause version are activated, the option to retire appears on their respective record pages.
- **[Transition Criteria for Compliance Policy Record Status](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_version_transition.htm&release=264.0.0&type=5)**  
    Learn about the scenarios and rules governing the status transition of Compliance Policy Version and Compliance Policy Clause Version records.
- **[Bulk Update a Compliance Policy Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_policy_bulk_update.htm&release=264.0.0&type=5)**  
    Bulk update the status field on compliance policy clause version records that are associated with a compliance policy version.