---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70b15f3ce39c78863bb78b4e7a0c82ac909130bcf049d1cdd219d6d5842457d7
title: Set Up Billing Employee Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_agentforce_billing_agent_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_agentforce_billing_agent_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fd77e79752bdb058d86c1d7638438d6026322e41658fc6bb6dea8dd5434b075
description: To use additional Billing features, turn on the required features and assign permissions.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Billing Employee Assistance

To use additional Billing features, turn on the required features and assign permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33779e79">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33779e79 ">To create an agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33779e79 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&type=5&language=en_US).
2. Verify that [Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_enable_usage_management.htm&language=en_US) is turned on in the org before you use Billing Employee Assistance.
3. [Create a permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&language=en_US) that includes the Prompt Template User permission and these app permissions for flow and flow orchestration: Manage Flow, Run Flows, and View Flows.
4. [Assign this permission set](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&language=en_US) to the appropriate standard user with a Billing Admin or Billing Operations User permission.