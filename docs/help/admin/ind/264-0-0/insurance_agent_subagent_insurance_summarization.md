---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af32d3b27cb07b96092e8a1c4309eb366abf729822540c8d8c7c4d7c6ed158ea
title: "Subagent: Insurance Summarization"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_agent_subagent_insurance_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_agent_subagent_insurance_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aef4e51e1b0f90619770076e34b05847a62b896579521d17f27da3844455d15e
description: The Insurance Summarization subagent answers questions related to the summary of an account, the summary of a policyholder, and the details of a quote. It retrieves and summarizes policyholder portfolios — including associated policies, assets, and coverages — and returns the line items and related relationships for individual insurance quotes.
products:
  - Financial Services
release: "264"
---
# Subagent: Insurance Summarization

The Insurance Summarization subagent answers questions related to the summary of an account, the summary of a policyholder, and the details of a quote. It retrieves and summarizes policyholder portfolios — including associated policies, assets, and coverages — and returns the line items and related relationships for individual insurance quotes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <span>Financial Services Cloud</span> and Agentforce for Financial Services add-on, or included in Agentforce 1 Financial Services Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56624e73">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56624e73 ">To configure and use the Insurance Summarization subagent:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56624e73 ">
            <p>FSC Insurance</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Access to Insurance Service Assistance</p>
          </td>

        </tr>
      </tbody>
    </table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">InsuranceSummarization</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Identify Record by Name</p>
              <p>Query Records</p>
              <p>Get Record Details</p>
              <p>Summarize Insurance Policyholder</p>
              <p style="margin-bottom:0;">Get Insurance Quote Details</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">See <a href="https://help.salesforce.com/s/articleView?id=ind.insurance_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Financial Services: Insurance Service
                Assistance</a>.</td>

          </tr>
        </tbody>
      </table>

## Examples of Utterances That Trigger This Subagent

- "Summarize policyholder John Doe."
- "Show me the details of account John Doe."
- "Give me details about a quote named Auto Gold Annual Insurance Quote."
- "Retrieve the details for this quote named Auto Gold Annual Insurance Quote."