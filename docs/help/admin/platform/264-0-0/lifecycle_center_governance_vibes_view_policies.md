---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ed93168328c71f8ee60bbf4d4115659f22e7ea6ecbd6b4077cb560b6cd3e13
title: View Governance Policies in Agentforce Vibes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_vibes_view_policies.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_view_policies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf5ef5cf167abde1956d8c7c52709410bc0cbfaf2dd2a000719392b48b294de1
description: Review governance policies in the Agentforce Vibes Toolkit to understand the instructions that guide the coding agent's work.
products:
  - Salesforce Platform
release: "264"
---
# View Governance Policies in Agentforce Vibes

Review governance policies in the Agentforce Vibes Toolkit to understand the instructions that guide the coding agent's work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Partner Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4720e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4720e71 ">To view policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4720e71 ">Agentforce Developer or Admin Tools</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

Connect Agentforce Vibes to a development sandbox linked to your Lifecycle Center hub org through DX Inspector. See [Connect Agentforce Vibes to Your Development Sandbox](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_connect_sandbox.htm&release=264.0.0&type=5 "Select your development sandbox as the default org in VS Code so Agentforce Vibes retrieves policies from your Lifecycle Center hub org.").

Governance policies appear read-only in Agentforce Vibes. Admins manage policy and rule status in the Lifecycle Center.

1. In the Agentforce Vibes panel, click **Toolkit**.
    
    The **Policies** item shows the policy count and the org that manages the policies. The **Policies** item is marked read-only.
2. Click **Policies**.
    
    The page lists the policies retrieved through your connected sandbox.
3. Review each policy's ID, name, and description.
    
    The policy ID is the code for that policy. For example, `DGP-000001` is the policy ID for the policy named `NO_SOQL_INJECTION`.
4. To view a policy's full definition, click the policy.

Developers can view policies and rules but can't change them in this view. To request a change to policy or rule status, contact your Lifecycle Center admin.

**Ask the Agent About Governance Policies**

To check which policies the agent has loaded, enter this prompt in **Chat**:

List the governance policies loaded for this org. For each policy, include the policy ID and the policy name.

#### See Also

- [How Governance Applies Policies in Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_how_it_works.htm&release=264.0.0&type=5 "Governance policies guide the coding agent's responses. Code Analyzer checks the agent's edits, and the agent attempts to fix violations.")
- [Access Policy Controls](https://help.salesforce.com/s/articleView?id=platform.devops_center_governance_access_policy_controls.htm&release=264.0.0&type=5 "Policy controls is your central workspace for reviewing and managing the governance policies and rules active in your org.")
- [Update Rule Status](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_update_rule_status.htm&release=264.0.0&type=5 "Turn a rule on or off to control how it's enforced for coding agents.")