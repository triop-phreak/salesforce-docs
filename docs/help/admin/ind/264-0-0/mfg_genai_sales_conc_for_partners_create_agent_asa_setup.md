---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9796de5dd837e8c06387d4b868dfb1c532c8b88462195a1a7f531b1e003d6b0f
title: Deploy Industries Sales Concierge for Partners to Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_sales_conc_for_partners_create_agent_asa_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_sales_conc_for_partners_create_agent_asa_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 33c01190bfebb7edda12aee5397f18edbfcaae4bbfb1b7c7cff24735622232fc
description: Make your Industries Sales Concierge for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
products:
  - Manufacturing
release: "264"
---
# Deploy Industries Sales Concierge for Partners to Experience Cloud Site

Make your Industries Sales Concierge for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
                with the Agentforce for Manufacturing add-on or included in Agentforce 1
                Manufacturing Edition. Requires each user to have the Agentforce for Manufacturing
                add-on to access the action.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63139e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63139e71 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63139e71 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63139e71 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63139e71 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Prepare Your Org for Industries Sales Concierge for Partners
- Configure User Permissions for Industries Sales Concierge for Partners.
- Create an Agent from an Industries Sales Concierge for Partners Template.

1. Enable Messaging Settings.
    1. From Setup, in the Quick Find box, enter Messaging, and select **Messaging Settings**.
    2. Turn on Messaging.
2. Create Routing Configurations for Your Queues
    
    1. From Setup in Salesforce Classic, enter Routing in the Quick Find box, select Routing Configurations, then click **New**.
    2. Specify the settings for your routing configuration as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e177"><strong class="uicontrol">Field</strong></th><td style="vertical-align:top;" headers="d63139e173-desc d63139e177"><strong class="uicontrol">Value</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e188">Routing Configuration Name</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e188">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e197">Developer Name</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e197">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e206">Routing Priority</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e206">1</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e215">Routing Model</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e215">Most Available</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e225">Capacity Type</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e225">Inherited</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e173-option" id="d63139e234">Units of Capacity</th><td style="vertical-align:top;" headers="d63139e173-desc d63139e234">5</td></tr></tbody></table>
3. Create a queue.
    
    1. From Setup in Salesforce Classic, enter Queues in the Quick Find box, select **Queues**, then click **New**.
    2. Specify the settings for your queue as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e273"><strong class="uicontrol">Field</strong></th><td style="vertical-align:top;" headers="d63139e269-desc d63139e273"><strong class="uicontrol">Value</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e284">Label</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e284">Messaging Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e293">Queue Name</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e293">Messaging_Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e302">Send Email to Members</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e302">False</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e311">Routing Configuration</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e311">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e321">Selected Objects</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e321">Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e269-option" id="d63139e330">Selected Members</th><td style="vertical-align:top;" headers="d63139e269-desc d63139e330">Admin User</td></tr></tbody></table>
4. Create a presence status.
    1. From Setup in Salesforce Classic, enter Presence in the Quick Find box, select **Presence Statuses**, then click **New**.
    2. Enter Label and Developer Name as Available.
    3. For Status Options, select **Online**.
    4. Move Messaging from Available Channels to Selected Channels.
    5. Click **Save**.
5. Create a Presence Status permission set.
    1. From Setup in Salesforce Classic, enter Permission in the Quick Find box, select **Permission Sets**, then click **New**.
    2. For Label and API Name, enter MIAWPermSet.
    3. For Description, enter 'This permission set grants access to messaging and the Available Messaging Status'.
    4. Save your changes.
    5. Under Apps, click on Service Presence Statuses Access.
    6. Click **Edit**.
    7. Move Available to Enabled Service Presence Statuses.
    8. Save your changes.
    9. Click **Manage Assignments**.
    10. Click on **Add Assignments**.
    11. Select Admin User.
    12. Save your changes.
    13. Click **Done**
6. Create a presence configuration.
    1. From Setup in Salesforce Classic, enter Presence in the Quick Find box, select **Presence Configurations**, then click **New**.
    2. For Presence Configuration Name, enter Messaging Presence Configuration.
    3. For Capacity, enter **20**.
    4. Click **Save**.
7. Create a flow for routing to agent and add resources.
    
    See [Automate Tasks with Flows](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US).
    
    1. From Setup, enter Flow in the Quick Find box, select **Flows**, then click **New Flow**.
    2. Select **Start From Scratch**.
    3. Click **Next**.
    4. Select **Omni-Channel Flow** and click **Create**.
    5. From the Toolbox menu, click **New Resource**.
    6. From the Resources panel, click **New Resource** and add the following variables.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e622"><strong class="uicontrol">Resource Type</strong></th><td style="vertical-align:top;" headers="d63139e618-desc d63139e622"><strong class="uicontrol">Variable</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e633">API Name</th><td style="vertical-align:top;" headers="d63139e618-desc d63139e633">recordId</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e642">Description</th><td style="vertical-align:top;" headers="d63139e618-desc d63139e642">The recordId is used to assign a messaging session to an Agent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e651">Data Type</th><td style="vertical-align:top;" headers="d63139e618-desc d63139e651">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e660">Available for input</th><td style="vertical-align:top;" headers="d63139e618-desc d63139e660">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e618-option" id="d63139e670">Available for output</th><td style="vertical-align:top;" headers="d63139e618-desc d63139e670">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e682"><strong class="uicontrol">Resource Type</strong></th><td style="vertical-align:top;" headers="d63139e678-desc d63139e682"><strong class="uicontrol">Variable</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e694">API Name</th><td style="vertical-align:top;" headers="d63139e678-desc d63139e694">input_record</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e703">Description</th><td style="vertical-align:top;" headers="d63139e678-desc d63139e703">Messaging session record assigned to an Agent</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e712">Data Type</th><td style="vertical-align:top;" headers="d63139e678-desc d63139e712">Record, Object: Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e721">Available for input</th><td style="vertical-align:top;" headers="d63139e678-desc d63139e721">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e678-option" id="d63139e731">Available for output</th><td style="vertical-align:top;" headers="d63139e678-desc d63139e731">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e744"><strong class="uicontrol">Resource Type</strong></th><td style="vertical-align:top;" headers="d63139e740-desc d63139e744"><strong class="uicontrol">Variable</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e756">API Name</th><td style="vertical-align:top;" headers="d63139e740-desc d63139e756">userId</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e765">Description</th><td style="vertical-align:top;" headers="d63139e740-desc d63139e765">To store the user id of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e774">Data Type</th><td style="vertical-align:top;" headers="d63139e740-desc d63139e774">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e783">Available for input</th><td style="vertical-align:top;" headers="d63139e740-desc d63139e783">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e740-option" id="d63139e793">Available for output</th><td style="vertical-align:top;" headers="d63139e740-desc d63139e793">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e805"><strong class="uicontrol">Resource Type</strong></th><td style="vertical-align:top;" headers="d63139e801-desc d63139e805"><strong class="uicontrol">Variable</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e816">API Name</th><td style="vertical-align:top;" headers="d63139e801-desc d63139e816">contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e825">Description</th><td style="vertical-align:top;" headers="d63139e801-desc d63139e825">To store the contact of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e834">Data Type</th><td style="vertical-align:top;" headers="d63139e801-desc d63139e834">Record, Object: Contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e843">Available for input</th><td style="vertical-align:top;" headers="d63139e801-desc d63139e843">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e801-option" id="d63139e853">Available for output</th><td style="vertical-align:top;" headers="d63139e801-desc d63139e853">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d63139e861-option" id="d63139e865"><strong class="uicontrol">Resource Type</strong></th><td style="vertical-align:top;" headers="d63139e861-desc d63139e865"><strong class="uicontrol">Variable</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e861-option" id="d63139e877">API Name</th><td style="vertical-align:top;" headers="d63139e861-desc d63139e877">frmUserId</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e861-option" id="d63139e886">Description</th><td style="vertical-align:top;" headers="d63139e861-desc d63139e886">Formula to extract user id</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e861-option" id="d63139e895">Data Type</th><td style="vertical-align:top;" headers="d63139e861-desc d63139e895">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d63139e861-option" id="d63139e904">Formula</th><td style="vertical-align:top;" headers="d63139e861-desc d63139e904">RIGHT({!input_record.MessagingEndUser.MessagingPlatformKey}, LEN({!input_record.MessagingEndUser.MessagingPlatformKey}) - FIND("uid:", {!input_record.MessagingEndUser.MessagingPlatformKey}) - 3)</td></tr></tbody></table>
8. Add elements to the flow for routing to agent.
    1. In the flow setup from the previous step, click the plus icon and add elements as follows, before you save and activate your flow.
        
        Make sure to keep your flow label as Route to Agent.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e930-option" id="d63139e934"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e930-desc d63139e934">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e930-option" id="d63139e943">Label</th>

            <td style="vertical-align:top;" headers="d63139e930-desc d63139e943">Load MU</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e930-option" id="d63139e952">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e930-desc d63139e952">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_abp_q1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_abp_q1k_njc">
                <li>Salesforce Object: MessagingEndUser</li>

                <li>Filter: Messaging User ID Equals input_record.MessagingEndUserId</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e969-option" id="d63139e973"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e969-desc d63139e973">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e969-option" id="d63139e982">Label</th>

            <td style="vertical-align:top;" headers="d63139e969-desc d63139e982">Is there a contact on MEU?</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e969-option" id="d63139e991">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e969-desc d63139e991">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_ssx_q1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_ssx_q1k_njc">
                <li>Outcome "Yes" (Do Nothing): input_record.MessagingEndUser.ContactId Is Null
                  False.</li>

                <li>Default Outcome: Proceed with below</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1008-option" id="d63139e1012"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1008-desc d63139e1012">Assignment <p>Add it at the start of Default Outcome branch of Is there a
                contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1008-option" id="d63139e1023">Label</th>

            <td style="vertical-align:top;" headers="d63139e1008-desc d63139e1023">Set userId</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1008-option" id="d63139e1032">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1008-desc d63139e1032">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_h1f_r1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_h1f_r1k_njc">
                <li>Action: Set userId Equals frmUserId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1047-option" id="d63139e1051"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1047-desc d63139e1051">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1047-option" id="d63139e1060">Label</th>

            <td style="vertical-align:top;" headers="d63139e1047-desc d63139e1060">Is there a user id</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1047-option" id="d63139e1069">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1047-desc d63139e1069">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_sfh_s1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_sfh_s1k_njc">
                <li>Outcome "Yes_User": userId Is Null False. </li>

                <li>Default outcome: Do nothing</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1086-option" id="d63139e1090"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1086-desc d63139e1090">Get Records <p>Add it at the start of the Yes_User branch of Is there a user
                id</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1086-option" id="d63139e1101">Label</th>

            <td style="vertical-align:top;" headers="d63139e1086-desc d63139e1101">Get User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1086-option" id="d63139e1110">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1086-desc d63139e1110">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_tqm_s1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_tqm_s1k_njc">
                <li>Object: User</li>

                <li>Filter: Id Equals userId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1127-option" id="d63139e1131"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1127-desc d63139e1131">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1127-option" id="d63139e1140">Label</th>

            <td style="vertical-align:top;" headers="d63139e1127-desc d63139e1140">Get Contact for User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1127-option" id="d63139e1149">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1127-desc d63139e1149">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_wyq_s1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_wyq_s1k_njc">
                <li>Salesforce Object: Contact</li>

                <li>Filter: Contact Id Equals Get_User.ContactId</li>

                <li>Store: Id, Name, AccountId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1169-option" id="d63139e1173"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1169-desc d63139e1173">Assignment</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1169-option" id="d63139e1182">Label</th>

            <td style="vertical-align:top;" headers="d63139e1169-desc d63139e1182">Assign User Contact to MEW</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1169-option" id="d63139e1191">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1169-desc d63139e1191">
              <p>Actions:</p>
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_m3v_s1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_m3v_s1k_njc">
                <li>Load_MU.ContactId = contact.Id</li>

                <li>Load_MU.Name = contact.Name</li>

                <li>Load_MU.AccountId = contact.AccountId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1214-option" id="d63139e1218"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1214-desc d63139e1218"> Update Records <p>Add it to the end of Yes_User branch of Is there a user id
                and to the end of Default Outcome branch of Is there a contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1214-option" id="d63139e1229">Label</th>

            <td style="vertical-align:top;" headers="d63139e1214-desc d63139e1229">Update MEU Info</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1214-option" id="d63139e1238">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1214-desc d63139e1238">
              <p>Action: </p>
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_ay1_t1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_ay1_t1k_njc">
                <li>Select : Use the IDs and all field values from a record or record collection </li>

                <li>Record or Record Collection: Load_MU.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d63139e1258-option" id="d63139e1262"> Element Type</th>

            <td style="vertical-align:top;" headers="d63139e1258-desc d63139e1262">Route Work</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1258-option" id="d63139e1271">Label</th>

            <td style="vertical-align:top;" headers="d63139e1258-desc d63139e1271">Route to Auto Agent</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d63139e1258-option" id="d63139e1280">Configuration Details</th>

            <td style="vertical-align:top;" headers="d63139e1258-desc d63139e1280">
              <a name="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_hsg_t1k_njc"><!-- --></a>
              <ul id="mfg_genai_sales_conc_for_partners_create_agent_asa_setup__ul_hsg_t1k_njc">
                <li>How Many Work Records to Route? : Single</li>

                <li>Record ID Variable: recordId</li>

                <li>Service Channel: Messaging</li>

                <li>Route To: Agentforce Service Agent</li>

                <li>Agentforce Service Agent: &lt;Name of the Service Agent&gt;</li>

                <li>Fallback Queue : Select Queue</li>

                <li>Fallback Queue Id: Messaging Queue</li>

              </ul>

            </td>

          </tr>
        </tbody></table>
9. Create an Experience Cloud site.
    1. In the Setup Quick Find, search for Digital Experiences, and under Digital Experiences, select **Settings**.
    2. Select **Enable Digital Experiences**.
    3. Save Your Experience Cloud site’s domain.
        
        For Example, orgfarm-xxxxxxxxxx.test1.my.pc-rnd.site.com
    4. Click **Save**.
10. Create a messaging channel.
    1. In the Setup Quick Find, search for Messaging, and select **Messaging Settings** .
    2. Select **New Channel** and click **Start**.
    3. Select **Enhanced Chat**.
    4. For Channel Name, enter Agent Channel.
    5. For Deployment Type, select Web.
    6. For Domain, add the site domain you saved in the previous step.
    7. Click **Next**.
    8. For Routing Type, select Omni-Flow.
    9. For Flow Definition, enter Route to Agent.
    10. For Fallback Queue, enter Messaging Queue.
    11. Save your changes.
    12. Accept the Terms and Conditions.
    13. Select **Add User Verification**.
11. Publish an embedded service deployment.
    
    Create an Embedded Service deployment that can be used to distribute your agent.
    
    1. In the Setup Quick Find, search for and select **Embedded Service Deployments**.
    2. Select Agent\_Channel.
    3. Click **Publish**.
12. Add the agent to your Experience Cloud site.
    1. [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.sa_admin_mfgcomenable_task.htm&type=5&language=en_US).
    2. From the Experience Builder Components list, select the Embedded Messaging component and drag it onto the footer of the Experience Builder.
    3. On the page, click to highlight the Embedded Messaging component.
    4. Make sure the Embedded Service Deployment, for example, Agent\_Channel, is selected.
    5. Go to Settings on Builder.
    6. Select Security and Privacy.
    7. Change the security level to Relaxed CSP.
    8. Publish your site.
    9. [In the property editor, select Add credential-based user verification](https://help.salesforce.com/s/articleView?id=service.miaw_credential_user_verification_setup.htm&type=5&language=en_US).