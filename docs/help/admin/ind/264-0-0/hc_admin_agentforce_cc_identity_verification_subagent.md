---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 195d5a283026c4e2c89358cd00599dcd5f88b19303b9900899ac66d55b4ba417
title: Configure the Contact Center Identity Verification Subagent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_agentforce_cc_identity_verification_subagent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_agentforce_cc_identity_verification_subagent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ed479d024b256e7d5bed07fba5bc621cab37d6f9264f2ce22bfbefd92510106
description: To verify a caller's identity before your contact center agent shares protected health information, review, configure, and add the Contact Center Identity Verification subagent and its actions to your contact center agent.
products:
  - Health
release: "264"
---
# Configure the Contact Center Identity Verification Subagent

To verify a caller's identity before your contact center agent shares protected health information, review, configure, and add the Contact Center Identity Verification subagent and its actions to your contact center agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Health Cloud and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20630e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20630e69 ">To manage subagents and actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20630e69 ">Manage AI Agents AND <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US&amp;type=5" target="_blank">the required permissions for your agent type</a></td>

          </tr>
        </tbody>
      </table>

Before you configure the Contact Center Identity Verification subagent, [Set Up Fields for Search and Verification](https://help.salesforce.com/s/articleView?id=ind.set_up_fields_for_search_and_verification.htm&language=en_US).

1. From the Agents list in the Agentforce Studio app, open the agent you use for your contact center.
2. From the Explorer panel, select **Subagents**.
3. From the list of subagents, select the **Contact Center Identity Verification** subagent, and then select **This Subagent's Actions**.
4. Verify that the Initiate Identity Verification, Validate Identity Verification, and Link Verified Account actions are active and associated with the Contact Center Identity Verification subagent.