---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a5ebd3b5141622a0d16bd59f295bb5cf4136014ab28ddd29bc6f4dabafd53cd
title: "Subagent: Consumption Management"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_usage_topic_consumption_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_usage_topic_consumption_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9ee04d6102b84d5a0c2fd5d12f3f3767a679421b5fca46395665476ad252f2bf
description: Get consumption details of accounts with resource overages and generate quotes for the resources with overages.
products:
  - Revenue Cloud
release: "264"
---
# Subagent: Consumption Management

Get consumption details of accounts with resource overages and generate quotes for the resources with overages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license and the Revenue Cloud Billing license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

## Topic Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">ConsumptionManagement</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Consumption Management Action</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_rev_usage_get_usage_details.htm&amp;language=en_US" target="_blank">Get Usage Details</a></p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&amp;language=en_US" target="_blank">Set Up Agentforce for Revenue Cloud</a></td>

          </tr>
        </tbody>
      </table>

## Considerations for Consumption Management

- To access the Consumption Management topic within the Revenue Quote Management template, turn on [Rate Management](https://help.salesforce.com/s/articleView?id=ind.rm_enable_rate_management.htm&type=5&language=en_US) and [Usage Management](https://help.salesforce.com/s/articleView?id=ind.um_enable_usage_management.htm&type=5&language=en_US).
- Make sure that the Wallet Management User and Usage Runtime user personas have the same object permissions as Traceability.
- The agent is available to authenticated users in Lightning Experience. Customers and partners who use Experience Cloud don’t yet have access to external digital agents.

## Examples of Utterances That Trigger This Subagent

- "I would like to get account usage details for Acme and Cloud Kicks."
- "What is the current consumption on my account?"
- “How many assets from Acme are with overages?”