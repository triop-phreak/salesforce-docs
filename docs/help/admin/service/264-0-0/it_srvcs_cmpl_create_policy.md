---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9d511af04b78b8f536ae7db048c0bebdf3a1691a6239d9cd94bfc898e76ab41
title: Create IT Compliance Policies and Policy Clauses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_cmpl_create_policy.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_cmpl_create_policy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c0314c5aaa227bd40093d3dac4547f7c268d69cb946c257fc60b18d2b578ae3
description: Create IT compliance policies and clauses to translate external regulatory frameworks, such as SOC 2 or HIPAA, into actionable internal standards. These records help you mitigate risk and ensure secure operations across your IT environment.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Create IT Compliance Policies and Policy Clauses

Create IT compliance policies and clauses to translate external regulatory frameworks, such as SOC 2 or HIPAA, into actionable internal standards. These records help you mitigate risk and ensure secure operations across your IT environment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29026e74">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29026e74 ">To create and manage policy records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29026e74 ">Compliance Admin permission set</td>

          </tr>
        </tbody>
      </table>

IT Compliance uses a versioned record system to ensure audit traceability. When you create a policy or clause, a version record is automatically created in Draft status. To keep your audit trail accurate, always create a new version record when you make significant updates to a policy or a clause.

1. From the App Launcher, find and select **IT Compliance**.
2. Open **Compliance Policies** from the navigation menu.
3. To create the high-level framework for your standards, click **New** and enter the policy details.
    
    For more details about creating a policy and a policy version, see [Create a Compliance Policy and a Compliance Policy Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_policy_version.htm&type=5&language=en_US).
4. To define specific clauses within a policy, click **Related** on the policy record.
5. Click **New** on Compliance Policy Clause and enter the clause details.
    
    For more details about creating a policy clause and policy clause version, see [Create a Compliance Policy Clause and a Compliance Policy Clause Version](https://help.salesforce.com/s/articleView?id=ind.business_compliance_suite_create_policy_clause_version.htm&type=5&language=en_US).
6. Save your changes.