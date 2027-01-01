---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89c9c4a73f2461a73d27fb923e9bd58568392c2932220a9cac9b2c35b73ae5af
title: Complete Required Setup for the Buyer Engagement Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_agent_buyer_engagement_complete_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_agent_buyer_engagement_complete_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68e2caba8938be32a7538e625c1f4ad4404657d7edf4b0a2465b35ef81803e98
description: Now that you’ve created an agent, complete the remaining steps to configure it for email messaging or web chat. Then configure supervisors to monitor agent performance, and edit record pages so that agents can access qualification details.
products:
  - Marketing
release: "264"
---
# Complete Required Setup for the Buyer Engagement Agent

Now that you’ve created an agent, complete the remaining steps to configure it for email messaging or web chat. Then configure supervisors to monitor agent performance, and edit record pages so that agents can access qualification details.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d45546e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">To configure and customize the Salesforce org:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">System Administrator profile AND Data Cloud Architect AND Marketing Cloud Admin
              permission sets </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">To configure most settings in <span>Marketing Cloud Next</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">Marketing Cloud Admin permission set </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">To configure required settings in Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">Data Cloud Architect permission set</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">To manage and configure the Buyer Engagement agent:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e49 ">Manage Customer Engagement Agent permission set</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45546e112">setup Task</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45546e115">Details</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d45546e118">location</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="setup Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e112 ">Configure Reply Management</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e115 ">Determine how your agent replies to email messages sent to its inbox. Select the From
              address that you created when you configured the required email settings. In the Agent
              Conversational Messaging section, click Configure, and then select the routing type
              <strong class="uicontrol">Agentforce Service Agent</strong>.
            </td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e118 ">Salesforce Go &gt; Buyer Engagement &gt; Configure Communication Channels &gt; Email</td>

          </tr>
          <tr class="">
            <td data-label="setup Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e112 ">Complete Required Setup for Web Chat</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e115 ">
              <p>For your agent to chat with visitors to your website, connect your agent to a channel
                and then add the agent to your website connector. Here’s a summary of the tasks to complete. </p>
              <ul>
                <li>Add Agent to Website Connector—Add the agent to the website connector that you created
                  when you set up external tracking. </li>

                <li>Customize Chat Invitation Settings—Select an embedded service deployment to further
                  define how the agent interacts with site visitors.</li>

                <li>Add Embedded Chat to Website—Connect your agent to a chat messaging channel for the
                  web. Select <strong class="uicontrol">Enhanced Chat</strong>, enter a channel name, and select
                  <strong class="uicontrol">Web</strong> as the deployment type. For the routing type, select
                  <strong class="uicontrol">Agentforce Service Agent</strong>. See <a href="https://help.salesforce.com/s/articleView?language=en_US&amp;id=service.miaw_configure_web_deployment_1.htm" target="_blank">Configure an Enhanced Web Chat Deployment</a>.
                </li>

              </ul>
            </td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e118 ">Salesforce Go &gt; Buyer Engagement &gt; Configure Communication Channels &gt; Web</td>

          </tr>
          <tr class="">
            <td data-label="setup Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e112 ">Edit Record Pages</td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e115 ">Edit record pages to make qualification details available to agents and other users.
              In each record page where you want the information to appear, add the Qualification Summary
              to the AI Summary Component. See <a href="https://help.salesforce.com/s/articleView?id=ind.einstein_summary_add_to_page.htm&amp;language=en_US" target="_blank">Add AI Summary to a Page</a>.</td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e118 ">Salesforce Go &gt; Buyer Engagement &gt; Build and Deploy Agents</td>

          </tr>
          <tr class="">
            <td data-label="setup Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e112 ">Configure Omni Supervisor </td>

            <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e115 ">Add and manage supervisors who monitor agent performance in real time, and manage
              their availability, capacity, and assignments. See <a href="https://help.salesforce.com/s/articleView?id=service.omnichannel_set_up_supervisors.htm&amp;language=en_US" target="_blank">Set Up Supervisors</a>.</td>

            <td data-label="location" class="slds-cell-wrap" style="vertical-align:top;" headers="d45546e118 ">Salesforce Go &gt; Buyer Engagement &gt; Build and Deploy Agents</td>

          </tr>
        </tbody>
      </table>