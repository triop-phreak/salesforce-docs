---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c7ebb99f1d2bc509a082431d328848bab511ab2022bccd3c63215572432bf226
title: Set Up Community and Partner Access for Agentforce in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_agent_set_up_community_and_partner_access_for_agentforce_in_revenue_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_agent_set_up_community_and_partner_access_for_agentforce_in_revenue_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa08171a7e5d43381a9bb0fd8cfc0fe6d109606100176f3608d69915e51dcff5
description: Make an Agentforce for Revenue agent available to customers or partners by configuring community or partner sites and enabling Embedded Messaging. You can create a community site for the Billing Service Assistance agent and a partner site for the Revenue Quote Management agent.
products:
  - Revenue Cloud
release: "264"
---
# Set Up Community and Partner Access for Agentforce in Revenue Cloud

Make an Agentforce for Revenue agent available to customers or partners by configuring community or partner sites and enabling Embedded Messaging. You can create a community site for the Billing Service Assistance agent and a partner site for the Revenue Quote Management agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a> with the Agentforce Employee Agent add-on.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d187250e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">To create Customer and Partner Community users and profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">
              <p>Manage External Users</p>
              <p>Manage Profiles and Permission Sets</p>
              <p style="margin-bottom:0;">Edit on Accounts</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">To use the Revenue Quote Management agent in the partner site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">
              <p>CalculatePrices API</p>
              <p>CalculateTaxes API</p>
              <p>InitiateAmendment API</p>
              <p>InitiateRenewal API</p>
              <p>Price and Tax Calculations on Quotes for Partner Community License</p>
              <p style="margin-bottom:0;">ProductAndPriceConfiguration API</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">To create and customize an Experience Cloud site by using the Self-Service Billing
              Portal template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">
              <p style="margin-bottom:0;">Billing Admin permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">To access Experience Cloud site created by using the Self-Service Billing Portal
              template:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d187250e77 ">
              <p style="margin-bottom:0;">Billing Experience Cloud User permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, [Set Up Agentforce for Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.rev_agent_setup.htm&type=5&language=en_US).

## Prepare Community and Partner Users

Create and configure users who can access the agent in a community or partner site.

1. Verify that these standard profiles exist:
    - Customer Community User
    - Customer Community Plus User
    - Partner Community User
2. Clone the required profile to create a custom community or partner profile.
3. From the App Launcher, open **Accounts**.
4. Create a new account or open an existing account.
5. From the account menu:
    
    | Option | Value |
    | --- | --- |
    | For community users | Enable Customer User |
    | For partner users | Enable As Partner |
6. Open the account’s Contacts related list.
7. From a contact record:
    
    | Option | Value |
    | --- | --- |
    | For community users | Enable Customer User |
    | For partner users | Enable Partner User |
8. Edit the user record and assign the Customer Community or the Partner Community license.
9. Select the custom profile and role for the user.
10. Save your changes.

## Grant Community or Partner Users Access to the Site and Agent

Grant site and agent access so community or partner users can interact with the agent from the Experience Cloud site.

1. In Setup, find and select **All Sites**.
2. Open your site workspace.
3. Click **Administration**, and then select **Members**.
4. Add the custom community or partner profiles.
5. Save your changes.
6. [Assign the custom Agentforce permission set to your community or partner users.](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm&language=en_US&type=5)

## Configure Embedded Messaging for the Site

With embedded messaging customers and partners can chat with the agent from your Experience Cloud site.

1. Turn on Messaging.
2. Set Up Omni Channel
    1. From Setup, find and select **Omni-Channel Settings**.
    2. Turn on Enable Omni-Channel and then select **Enable Skills-Based and Direct-to-Agent Routing**.

## Configure Routing and Queues

Create a fallback queue so conversations can route to service reps when the agent can’t resolve a request.

1. [Create routing configurations for your queues.](https://help.salesforce.com/s/articleView?id=service.service_presence_create_routing_configuration.htm&type=5&language=en_US)
2. [Create your queues](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)
    
    Note This queue acts as a fallback. If the Omni-Channel flow can’t route a conversation to the agent, the conversation is sent to this queue and assigned to a service rep.
3. In the Routing Configuration field, select the routing configuration you created.
4. Under Supported Objects, add **Messaging Session**.
5. Add supported objects based on the user type: <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <thead class="slds-text-title_caps ">
              <tr><th style="vertical-align:bottom;text-align:left;" id="d187250e506-option">Option</th>

              <th style="vertical-align:bottom;text-align:left;" id="d187250e506-desc">Value</th>
            </tr></thead>
            <tbody><tr class="">
              <th style="vertical-align:top;" headers="d187250e506-option" id="d187250e519">For community users:</th>

              <td style="vertical-align:top;" headers="d187250e506-desc d187250e519">
                <ul>
                  <li>Billing Account</li>

                  <li>Billing Milestone Plan</li>

                  <li>Billing Schedule Group</li>

                  <li>Invoice</li>

                  <li>Messaging User</li>

                  <li>Messaging Session</li>

                </ul>

              </td>

            </tr>
            <tr class="">
              <th style="vertical-align:top;" headers="d187250e506-option" id="d187250e550">For partner users:</th>

              <td style="vertical-align:top;" headers="d187250e506-desc d187250e550">
                <ul>
                  <li>Messaging Session</li>

                </ul>

              </td>

            </tr>
          </tbody></table>
6. In the Queue Members section, add your service reps to Selected Users.
7. Save your changes.

## Create an Omni-Channel Flow

Use an Omni-Channel flow to route messages to the agent and send unresolved requests to a fallback queue.

1. [Create an Omni-Channel flow with a Route Work element.](https://help.salesforce.com/s/articleView?id=service.miaw_prepare_org_1.htm&type=5#:~:text=a%20supported%20object.-,Create%20an%20Omni%2DChannel%20Flow,-Create%20an%20Omni&language=en_US)
2. Specify these details:
    
    | Option | Value |
    | --- | --- |
    | Record ID | The recordId variable that you created. |
    | Service Channel | Messaging |
    | Route To | Agentforce <Employee/Service> Agent |
    | Agentforce <employee/service> Agent | <your agent name> |
    | Fallback Queue | The messaging queue that you previously created. |

## Create and Add an Enhanced Chat Channel

Create an Enhanced Chat channel to connect your Experience Cloud site to Omni-Channel routing and the agent experience.

1. [Create an Enhanced Chat messaging channel](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US&type=5).
2. Add these to your messaging channel:
    1. Your Experience Cloud site domain
    2. The Omni-Channel flow
    3. The messaging queue
3. Activate the channel.

## Add Embedded Messaging to the Site

Enable messaging on your Experience Cloud site so customers or partners can chat with the agent in context.

1. From Setup, find **Digital Experiences**, and then select **All Sites**.
2. Open your site in **Builder**.
3. Drag the Embedded Messaging component to the canvas.
4. Configure the component and select **credential-based user verification**.
5. Publish the site.
    
    After publishing, users can open the chat window and interact with the agent from the site.

If you’re setting up the Billing Service Assistance agent for community users, complete [Set Up the Billing Service Assistance Agent for Experience Cloud](https://help.salesforce.com/s/articleView?id=ind.billing_set_up_billing_service_assistance_agent_for_experience_cloud.htm&type=5&language=en_US).