---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eac53be9de8a773c7bd5e323da10cb7e24d6b8be910fd52438f67c74f55a12b9
title: Set Up Context-Aware Quick Chat for Financial Services Client Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_fsc_portal_quick_chat.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_fsc_portal_quick_chat.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2230346f70e60f2c6ab16c50b7bbeb543bc95d11fb6558ce2f717eb4941d0c3
description: Configure the Context-Aware Quick Chat component on your Financial Services Client portal to help your portal users understand complex financial information as they read. Your portal users can highlight text within knowledge articles to ask the agent for clarification, receiving faster answers without leaving the page.
products:
  - Financial Services
release: "264"
---
# Set Up Context-Aware Quick Chat for Financial Services Client Portal

Configure the Context-Aware Quick Chat component on your Financial Services Client portal to help your portal users understand complex financial information as they read. Your portal users can highlight text within knowledge articles to ask the agent for clarification, receiving faster answers without leaving the page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d326572e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">To create an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">Create and Set Up Experiences AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">To customize a Financial Services Client Portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">
              <p>Be a member of the portal AND Create and Set Up Experiences </p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;"> Be a member of
                the portal AND View Setup and Configuration AND an Experience Cloud admin, publisher, or
                builder in that portal</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">To create and manage Agentforce Service agents:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">Create and Set Up Experiences AND View Setup and Configuration AND be a member of the
              site OR View Setup and Configuration AND be a member of the site AND have appropriate <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>.</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">To enable digital experiences:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">To set up Enhanced Chat:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d326572e71 ">Customize Application AND Modify Metadata Through Metadata API Function</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Verify that Data 360 is provisioned and set up in your org](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm&language=en_US&type=5)
- Prepare the source document with information on financial services and make sure the data follows best practices. See [Prepare your data](https://help.salesforce.com/s/articleView?id=ai.data_library_prepare.htm&language=en_US&type=5)
- [Set up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&language=en_US&type=5)
- [Enable Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&language=en_US&type=5)

1. [Create an Agent from an Agentforce Service Agent Template](https://help.salesforce.com/s/articleView?id=ai.service_agent_setup.htm&language=en_US) in the Legacy Agentforce Builder.
    1. From Setup, in the Quick Find box, enter Agents, and then select **Agentforce Agents**.
    2. Click **New Agent**.
    3. Select **Create from a Template**. Select the template that you want to use to create an agent, and then click **Next**.
    4. Review the topics that come with your template. Then click **Next**.
    5. Give your agent a unique name, API name, description, role, and company.
    6. Under Agent User, select **Digital Agent**. Then click **Next**.
2. Configure a data library using Salesforce Knowledge to improve your agent’s response accuracy.
    1. [Create a Data Library](https://help.salesforce.com/s/articleView?id=ai.data_library_create.htm&language=en_US).
    2. [Configure Salesforce Knowledge as a Data Source for Your Library](https://help.salesforce.com/s/articleView?id=ai.data_library_select_fields.htm&language=en_US).
3. To ground your agent's responses, select the data source you created previously to use with the Answer Questions with Knowledge action. Then click **Create**.
4. When you're ready, [activate your agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm&language=en_US&type=5).
5. [Create Your First Enhanced Chat Channel and Deployment](https://help.salesforce.com/s/articleView?id=service.miaw_quick_start.htm&language=en_US&type=5) to deliver enhanced pre-chat support to your customers on your Financial Services Client portal.
6. [Create Data Categories for Articles, Answers, and Ideas](https://help.salesforce.com/s/articleView?id=service.category_parent_admin.htm&language=en_US) to organize and control access to groups of information.
7. [Configure an Enhanced Web Chat Deployment in an Experience Builder](https://help.salesforce.com/s/articleView?id=service.miaw_deployment_experience_builder.htm&language=en_US) by using the Embedded Messaging component.