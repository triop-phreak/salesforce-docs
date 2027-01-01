---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c513e994d156a4225de6bbc8d9c4961b5665fc482bac4b851759f8f8e8b9bb2
title: Set Up Financial Advisor Assistance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_financial_advisor_assistance_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7d46056b5454d61c30c630d1edd9d6eebd5246d0f77a4aab9241c26dc758d7f8
description: Assign permissions, turn on Wealth Agent and Financial Account Management Standard Objects settings, and set up group membership.
products:
  - Financial Services
release: "264"
---
# Set Up Financial Advisor Assistance

Assign permissions, turn on Wealth Agent and Financial Account Management Standard Objects settings, and set up group membership.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d367916e71">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">To use <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">
              <p>Financial Services Cloud Extension</p>
              <p>OR</p>
              <p>FSC Foundation</p>
              <p>OR</p>
              <p>FSC
                Sales</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">FSC Service</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">To use Financial Advisor Assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">
              <p>Einstein for Financial Services user permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Advisor
                Assistance setting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">Agent Platform Builder permission set</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">Execute Prompt Templates user permission</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">To use Financial Account Management standard objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d367916e71 ">Financial Account Management Standard Objects setting</td>

          </tr>
        </tbody>
      </table>

1. Assign Agentforce, Financial Services Cloud, Agentforce, and Prompt Template permissions.
2. [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US).
3. [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US).
4. Turn on Financial Advisor Assistance.
    1. From Setup, find and select **Financial Advisor Assistance**.
    2. Turn on **Financial Advisor Assistance**.
5. Turn on Financial Account Management Standard Objects.
    1. From Setup, find and select **Financial Account Settings**.
    2. Turn on **Financial Account Management Standard Objects**.
6. [Set Up Group Membership](https://help.salesforce.com/s/articleView?id=ind.group_membership_set_up.htm&language=en_US).
7. Turn on account to contact relationship.
    1. In Setup, find and select **Account Settings**.
    2. In the Contacts to Multiple Accounts Settings section, select **Allow users to relate a contact to multiple clients & prospects**.
    3. Save your changes.