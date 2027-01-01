---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 302b0115c232552c0e1007d4aff72e36d13c5ec7b45cb64351e3f37d0535e709
title: Connect Agentforce Vibes to Your Development Sandbox
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/lifecycle_center_governance_vibes_connect_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_connect_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b15f62d9f22a502b285164868f2a21a4c5bf5e03ea80c5dcf5f855cfdc76c039
description: Select your development sandbox as the default org in VS Code so Agentforce Vibes retrieves policies from your Lifecycle Center hub org.
products:
  - Salesforce Platform
release: "264"
---
# Connect Agentforce Vibes to Your Development Sandbox

Select your development sandbox as the default org in VS Code so Agentforce Vibes retrieves policies from your Lifecycle Center hub org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Partner Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18106e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18106e71 ">To set your development sandbox as the default org in VS Code:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18106e71 ">Agentforce Developer or Admin Tools</td>

          </tr>
        </tbody>
      </table>

**Before You Begin**

- Governance is turned on in your Lifecycle Center hub org.
- Your development sandbox is connected to the hub through DX Inspector and has the required named credentials.
- You have the API Enabled permission in the development sandbox.
- Your development sandbox is authorized in VS Code.

1. Open your Salesforce DX project in VS Code.
2. In the status bar, click the org name or the plug icon.
3. Select the development sandbox connected to your Lifecycle Center hub org through DX Inspector.

Your development sandbox is the default org for the project. Agentforce Vibes retrieves governance policies through that org connection. See [Default Org](https://developer.salesforce.com/docs/platform/sfvscode-extensions/guide/default-org.html).

To review the policies, see [View Governance Policies in Agentforce Vibes](https://help.salesforce.com/s/articleView?id=platform.lifecycle_center_governance_vibes_view_policies.htm&release=264.0.0&type=5 "Review governance policies in the Agentforce Vibes Toolkit to understand the instructions that guide the coding agent's work.").