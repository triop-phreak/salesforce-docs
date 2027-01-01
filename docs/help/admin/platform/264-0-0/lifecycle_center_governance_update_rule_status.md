---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02388cf2015c9c69022ee02450bc641d9259de9441a5991f76530a360cfd96ab
title: Update Rule Status
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_update_rule_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_update_rule_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e4d6396f036e476459ce37accb06ac7a0ae708b11c06a9283cf48741a273de3
description: Turn a rule on or off to control how it's enforced for coding agents.
products:
  - Salesforce Platform
release: "264"
---
# Update Rule Status

Turn a rule on or off to control how it's enforced for coding agents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong> (API access required), <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19922e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19922e71 ">To update rule status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19922e71 ">Lifecycle Center Admin</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19922e71 ">To view rule status:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19922e71 ">Lifecycle Center User</td>

          </tr>
        </tbody>
      </table>

You must have access to policy controls before updating rule status. See [Access Policy Controls](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_access_policy_controls.htm&release=264.0.0&type=5 "Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.").

1. On the **Policies** page, click the name of a policy to open its details.
    
    The policy's rules are listed with their current status. All rules are enabled by default.
2. Turn a rule on or off using its toggle.
3. Repeat for each rule you want to update.

A rule's new status takes effect immediately. An enabled rule evaluates coding agent activity and prevents violations. A disabled rule's enforcement stops evaluating coding agent activity. To view how your rule updates affect Agentforce Vibes coding agents, see [View active policies in Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-ai-governance.html).

#### See Also

- [Rule Enforcements](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_enforcements.htm&release=264.0.0&type=5 "Each Governance rule maps to an enforcement that checks coding agent activity against that rule.")