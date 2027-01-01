---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d4868d97e307cfefd6abec0cf2e2032c8bebc982062848c68d50d8015af75f79
title: "Subagent: Driver Finance Account Summary"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_genai_driver_fin_acc_summ_topic.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_genai_driver_fin_acc_summ_topic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc474759672509d10b2c671b6689a9587e6b6a56e792528300b2db39ab5f9b9
description: Sales or service representatives in an automotive company can use the Driver Finance Account Summary subagent to summarize the financial information of a customer account and the associated financial accounts. Agentforce also helps to create tasks based on the financial account summaries.
products:
  - Automotive
release: "264"
---
# Subagent: Driver Finance Account Summary

Sales or service representatives in an automotive company can use the Driver Finance Account Summary subagent to summarize the financial information of a customer account and the associated financial accounts. Agentforce also helps to create tasks based on the financial account summaries.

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

            <td class="slds-cell-wrap" style="vertical-align:top;">DriverFinanceAccountSummary</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Included Agent Actions</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_fin_profile.htm&amp;language=en_US" target="_blank">Summarize Customer Finance Profile</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_veh_for_cust.htm&amp;language=en_US" target="_blank">Get Vehicles for a Customer</a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_fin_acc_for_cust.htm&amp;language=en_US" target="_blank">Summarize Financial Account for
                    Customer</a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Considerations

- This subagent retrieves data from the Application Form object, which requires the Vehicle and Asset Lending license. Customers without this license need to update the standard flow, Get Financial Account Summary Details.
- The actions Summarize Customer Finance Profile and Summarize Financial Account for Customer utilize flows to retrieve data from their respective objects. Ensure these objects are accessible and contain relevant information. If not, the default flow implementation should be overridden with a custom one.
- The financial account summary displays a count of all open cases, followed by the three most recently created cases.
- The summaries for account and financial account do not show the currency codes. Customers need to add the relevant currency codes to the applicable fields in the prompt instructions of the flows for the respective predefined actions.
- When fetching the financial accounts for an account, the top five records are shown, sorted by Opening Date (with null values appearing last).

## Examples of Utterances That Trigger This Subagent

- “Generate a summary for the Neogen Loan account”
- “Summarize the Neogen LXi vehicle loan”

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_example.png)

Example Here’s how sales and service representatives at automotive companies can generate summaries of financial information for a customer and increase work efficiency by using Agentforce.

   
| Instructions | Example Utterance or User Input | Agent response | Standard Action Engaged |
| --- | --- | --- | --- |
| Generate a summary for the financial information of a customer from the account record page. | "Summarize the financial information for this account" | The agent summarizes the financial information of the account in a detailed list, including information such as, financial accounts, application forms, and opportunities. | [Summarize Customer Finance Profile](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_fin_profile.htm&language=en_US) |
| Get a list of the financial accounts associated with the account. | "Get all the financial accounts for this account" | The agent shows a list of the associated financial accounts. | [Get Vehicles for a Customer](https://help.salesforce.com/s/articleView?id=ai.agent_ref_get_veh_for_cust.htm&language=en_US) |
| Select the relevant financial account and generate a summary. | John's Car Loan | The agent summarizes the financial account in a detailed list, including information such as parties, statements, fees, and balances. | [Summarize Financial Account for Customer](https://help.salesforce.com/s/articleView?id=ai.agent_ref_summ_cust_fin_acc_for_cust.htm&language=en_US) |

Create a to-do for an account by selecting the option from the action recommendations on the Agentforce window.