---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd0d30ab46b88f0d1255eb6bebf71c903dd49f7da54f7a83f2b0b389f0dafbf6
title: Guiding Agents to Engage with Prospects by Using Actionable List Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_list_engagement.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_list_engagement.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ae2bf4f1018c5f0cb2789aecc68e52854376e05090c5aa8fcd6db9f41b825838
description: Help your sales agents and service agents engage with the prospects, including existing customers, interested in a product or service, such as an insurance or vacation package. Allow agents to complete an engagement seamlessly without having to leave the sales console. They can document a prospect's responses, complete transactions, and wrap up the engagement by taking notes and scheduling a follow-up meeting.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Guiding Agents to Engage with Prospects by Using Actionable List Engagement

Help your sales agents and service agents engage with the prospects, including existing customers, interested in a product or service, such as an insurance or vacation package. Allow agents to complete an engagement seamlessly without having to leave the sales console. They can document a prospect's responses, complete transactions, and wrap up the engagement by taking notes and scheduling a follow-up meeting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Starter</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Agents can access the Actionable List Engagement component on the sales console. The component contains an OmniScript to guide agents through the various stages of a prospect engagement. As an example, the stages can include:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d7022e76">STAGE</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d7022e79">TASKS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="STAGE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e76 ">Precall</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e79 ">Before interacting with a prospect, the agent is taken through a
            compliance check to ensure that they’re compliant with their company’s
            prospect engagement policies. This stage can also provide reference
            material about products or services to prepare for the call.</td>

        </tr>
        <tr class="">
          <td data-label="STAGE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e76 ">Call</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e79 ">
            <p>During the call, the agent performs these tasks.</p>
            <ul>
              <li>Mark the prospect’s response as accept, reject, or reschedule. </li>
              <li>If the prospect agrees to the call, read the call script. </li>
              <li>Select <strong class="uicontrol">Yes</strong> or <strong class="uicontrol">No</strong>
                based on the prospect's interest in the product or service
                offered. </li>
              <li>If the prospect is interested in the offer, perform the
                configured actions, such as fetch prospect details, log a case
                for follow up by other teams, and send details by email to the
                prospect. </li>
              <li>Note down the reason if the prospect rejects the offer.</li>
              <li>Reschedule the call if the prospect is busy.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="STAGE" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e76 ">Wrap up</td>

          <td data-label="TASKS" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d7022e79 ">
            <p>After the call, the agent performs these tasks.</p>
            <ul>
              <li>Note the outcome of the call with the prospect.</li>
              <li>Send the prospect a survey to get their feedback on the
                call.</li>
            </ul>
          </td>

        </tr>
      </tbody>
    </table>

In addition to sales engagements, agents can use the component for service engagements as well, such as following up with customers and booking appointments with customers.

- **[Add Actionable List Engagement to a Page](https://help.salesforce.com/s/articleView?id=ind.add_actionable_list_engagement_to_a_page.htm&release=264.0.0&type=5)**  
    Make the Actionable List Engagement component available to your agents by adding it to the desired Account or Contact record page. Agents can use the Actionable List Engagement component to engage with prospects.
- **[Provide Access to OmniScripts](https://help.salesforce.com/s/articleView?id=ind.provide_access_to_omniscripts_ale.htm&release=264.0.0&type=5)**  
    Give standard users or agents access to OmniScripts so that they can see an OmniScript in the Actionable List Engagement component.
- **[Engaging with Prospects and Following Scripts](https://help.salesforce.com/s/articleView?id=ind.engage_with_prospects.htm&release=264.0.0&type=5)**  
    Proactively engage with prospects by using the Actionable List Engagement component on the Account or Contact record page. Promote new products and services to the prospects and transact with them.

#### See Also

- [OmniScripts](https://help.salesforce.com/s/articleView?id=xcloud.os_omniscripts_8355.htm&type=5&language=en_US)
- [Actionable Segmentation](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation.htm&type=5&language=en_US)