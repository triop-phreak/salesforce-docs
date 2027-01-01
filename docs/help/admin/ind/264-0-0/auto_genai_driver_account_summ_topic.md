---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e420eedb54a688bf5ca3d986c21a74cd8102366cdfc122b5dc279a10893061f5
title: "Subagent: Driver Account Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_driver_account_summ_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_driver_account_summ_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04228b36e4e38ef7e36e0d6b85f566bbe17942ce0aaffa9f804240593897199f
description: Sales or service representatives in an automotive company can use the Driver Account Summary subagent to summarize customer accounts and their vehicles. Agentforce also helps to create tasks based on the vehicle summaries.
products:
  - Automotive
release: "264"
---
# Subagent: Driver Account Summary

Sales or service representatives in an automotive company can use the Driver Account Summary subagent to summarize customer accounts and their vehicles. Agentforce also helps to create tasks based on the vehicle summaries.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Agentforce for Automotive add-on or included in Agentforce 1 Automotive Edition. Requires each user to have the Agentforce for Automotive add-on to access the action.</td></tr></tbody></table>

## Subagent Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">API Name</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">DriverAccountSummary</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_acc.htm&amp;language=en_US" target="_blank">Summarize Customer Account</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_veh_for_cust.htm&amp;language=en_US" target="_blank">Get Vehicles for a Customer</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_veh_perf.htm&amp;language=en_US" target="_blank">Summarize Vehicle Performance</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- The underlying data in the standard actions is derived from standard Salesforce objects as well as Data Cloud objects.
- The actions Summarize Customer Account and Summarize Vehicle Performance utilize flows to retrieve data from their respective objects. Ensure these objects are accessible and contain relevant information. If not, the default flow implementation should be overridden with a custom one.
- In the Summarize Customer Account action, the Contact ID of the data model object, "Driver Performance Summary" must be mapped to the account's contact ID, including the Person accounts with an implicitly created contact. The data space is "default".
- Households are displayed only for Person accounts.
- For an account's vehicle list retrieval, the top five vehicle records, ordered by Manufactured Date (with null values appearing last), will be presented.
- The Summarize Vehicle Performance action prompt leverages a context service and a flow to ground the data, with a portion of the data being retrieved from the context service and the other portion from the flow, Get Vehicle Summary Details.

## Examples of Utterances That Trigger This Subagent

- “Generate a summary for the Neogen account”
- “Summarize the Neogen LXi vehicle”

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example Here’s how sales and service representatives at automotive companies can generate account and vehicle summaries for a customer and increase work efficiency by using Agentforce.

   
| Instructions | Example Utterance or User Input | Agent response | Standard Action Engaged |
| --- | --- | --- | --- |
| Generate an account summary from its record page. | "Generate a summary for this account" | The agent summarizes the account in a detailed list, including information such as, vehicle and asset counts, household details, and engagement interactions. | [Summarize Customer Account](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_acc.htm&language=en_US) |
| Summarize a particular vehicle associated with the account. | "Summarize a vehicle for this account" | The agent shows a list of the associated vehicles for user selection. | [Get Vehicles for a Customer](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_veh_for_cust.htm&language=en_US) |
| Select the relevant vehicle and generate a summary. | NeoGen X1 | The agent summarizes the vehicle in a detailed list, including information such as, vehicle telematics, vehicle performance, active alerts and cases. | [Summarize Vehicle Performance](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_veh_perf.htm&language=en_US) |

Create a task for a vehicle by selecting the option from the action recommendations on the Agentforce window.