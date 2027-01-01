---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3af05fe7d4f6848cc78a2826d7d24e6ab84f6e4b40c7a97afb28401b13116e99
title: Work with Your Financial Advisor Assistance Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_financial_advisor_assistance_work_with_agents.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_financial_advisor_assistance_work_with_agents.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feb274f1b2901f42fef23f52f0dd6342d57a0d6084f7658fa980c67bb407fcb0
description: "Use the Agentforce for Financial Services: Financial Advisor Assistance agent to create a summary of a client's financial accounts, plans, goals, and other household details."
products:
  - Financial Services
release: "264"
---
# Work with Your Financial Advisor Assistance Agent

Use the Agentforce for Financial Services: Financial Advisor Assistance agent to create a summary of a client's financial accounts, plans, goals, and other household details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d325914e71">Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">To use <span>Financial Services Cloud</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">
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
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">To use Financial Advisor Assistance:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">
              <p>Einstein for Financial Services user permission</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Financial Advisor
                Assistance setting</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">To use Agentforce:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">Agent Platform Builder permission set</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">To run Prompt Templates:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">Execute Prompt Templates user permission</td>

          </tr>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">To use Financial Account Management standard objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d325914e71 ">Financial Account Management Standard Objects setting</td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, select **Wealth Management**.
2. Click the Ask Agentforce icon, and then select Financial Advisor Assistance.
3. Ask the agent questions such as these:
    
    Provide a summary for Account Rachel Morris.
    
    How close is Account Rachel Morris to achieving their financial goals?
    
    Compare account Rachel Morris's actual and target portfolio allocation.