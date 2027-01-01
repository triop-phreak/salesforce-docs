---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df6ac900d40ecc315d2194bfd7a9c79c1b504c57444831862eba8846d13d86bb
title: Access Policy Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_governance_access_policy_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_access_policy_controls.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d287c085c79d74f99d1a58724743ecacbe394d8d1bc5c3b1df1a2f97e0936e7
description: Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.
products:
  - Salesforce Platform
release: "264"
---
# Access Policy Controls

Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30186e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30186e71 ">To manage policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30186e71 ">Lifecycle Center Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30186e71 ">To view policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30186e71 ">Lifecycle Center User</td>

          </tr>
        </tbody>
      </table>

Make sure Lifecycle Center Governance is enabled. See [Enable Lifecycle Center Governance](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_enable.htm&release=264.0.0&type=5 "Enable Lifecycle Center Governance to unlock policy controls in your org and start enforcing policies across coding agents.").

1. In the left navigation, under **Governance**, click **Policies**.
    
    The Policy page opens, showing all policies organized by category with their current status.
2. Select the dropdown to activate or deactivate a policy.
3. Click the policy name to view policy rules and enforcements.

You can now manage policies in Lifecycle Center. Agentforce Vibes coding agents receive these policies automatically. To view active policies in Agentforce Vibes, see [View active policies in Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-ai-governance.html).