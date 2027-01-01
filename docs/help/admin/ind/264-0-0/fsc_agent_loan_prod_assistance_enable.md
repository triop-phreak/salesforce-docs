---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2074245a7bd8419d49474da4a081ccf9a07f7af54fe4451ff60edae242730e9
title: Get Your Digital Origination for Lending Org Ready to Use Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_agent_loan_prod_assistance_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_agent_loan_prod_assistance_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e213120537a4c3e6b4c83edb202ce60866c1928ed72dc98eef11de3a9c2dfba
description: Before you get started with Loan Product Assistance Agentforce Service Agent, create records and permission sets.
products:
  - Financial Services
release: "264"
---
# Get Your Digital Origination for Lending Org Ready to Use Agentforce

Before you get started with Loan Product Assistance Agentforce Service Agent, create records and permission sets.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195211e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195211e71 ">To enable Digital Origination:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195211e71 "> Digital Lending Permissions</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195211e71 ">To enable Agentforce: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195211e71 ">
              <p>Manage AI Agents</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Make sure your org is provisioned with these add-on licenses
    - AgentforceServiceAgentManagerAddon
    - DigitalOriginationAgentforceAddOn
    - DigitalLendingAddOn
    - CdpDataSpaces
    - EinsteinGPTPlatformAddOn
    - EinsteinGPTCopilotAddOn
    - EinsteinGPTPromptBuilderAddOn
    - FlexCreditsMeteringAddon
    - GenieDataplatformStarter

1. From Setup, in the Quick Find box, enter Digital Origination, and then select **Digital Origination**.
2. Turn on **Digital Origination**.
3. Create records for Product, Program, Program Product, Term, Term Related Object, Product List Rate, and Product Fee.
    
    Make sure the Product Family values in the Product object are active.
4. Specify the Product Category value in the Product Family field.
    
    The Product Family value must include "loan" for agents to recognize the product as a loan product.