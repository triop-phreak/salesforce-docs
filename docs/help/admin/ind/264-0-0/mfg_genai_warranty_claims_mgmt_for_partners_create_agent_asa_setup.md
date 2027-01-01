---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eae83ca04f448930d54d391659ffa138c1a11616e81d6000f77496499201878c
title: Deploy Warranty Claims Assistance for Partners to Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: df5359fb74b8a63b8c831ce0e4ba8f7d949faff9c584661a45f8483c6c2101d3
description: Make your Warranty Claims Assistance for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.
products:
  - Manufacturing
release: "264"
---
# Deploy Warranty Claims Assistance for Partners to Experience Cloud Site

Make your Warranty Claims Assistance for Partners agent available to customers directly on your Experience Cloud site. Configure chat and routing settings to handle incoming inquiries, and use a deployment to embed the messaging experience for your customers.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55953e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55953e71 ">To create and edit a flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55953e71 ">Manage Flow permission</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55953e71 ">To customize an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55953e71 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND View Setup and Configuration AND be an experience
                admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Prepare Your Org for Warranty Claims Assistance for Partners](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_setup_prep_org.htm&type=5&language=en_US)​.
- [Configure User Permissions for Warranty Claims Assistance for Partners](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_perms.htm&type=5&language=en_US).
- [Create an Agent from a Warranty Claims Assistance for Partners Template](https://help.salesforce.com/s/articleView?id=ind.mfg_genai_warranty_claims_mgmt_for_partners_create_agent.htm&type=5&language=en_US)

1. Enable Messaging Settings.
    1. From Setup, in the Quick Find box, enter Messaging, and select **Messaging Settings**.
    2. Turn on Messaging.
2. Create Routing Configurations for Your Queues
    
    1. From Setup in Salesforce Classic, enter Routing in the Quick Find box, select Routing Configurations, then click **New**.
    2. Specify the settings for your routing configuration as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e185"><strong class="uicontrol">Field</strong></th><td style="vertical-align:top;" headers="d55953e181-desc d55953e185"><strong class="uicontrol">Value</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e196">Routing Configuration Name</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e196">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e205">Developer Name</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e205">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e214">Routing Priority</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e214">1</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e223">Routing Model</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e223">Most Available</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e233">Capacity Type</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e233">Inherited</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e181-option" id="d55953e242">Units of Capacity</th><td style="vertical-align:top;" headers="d55953e181-desc d55953e242">5</td></tr></tbody></table>
3. Create a queue.
    
    1. From Setup in Salesforce Classic, enter Queues in the Quick Find box, select **Queues**, then click **New**.
    2. Specify the settings for your queue as follows and save your changes.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e281"><strong class="uicontrol">Field</strong></th><td style="vertical-align:top;" headers="d55953e277-desc d55953e281"><strong class="uicontrol">Value</strong></td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e292">Label</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e292">Messaging Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e301">Queue Name</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e301">Messaging_Queue</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e310">Send Email to Members</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e310">False</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e319">Routing Configuration</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e319">messagingRoutingConfig</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e329">Selected Objects</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e329">Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e277-option" id="d55953e338">Selected Members</th><td style="vertical-align:top;" headers="d55953e277-desc d55953e338">Admin User</td></tr></tbody></table>
4. Create a presence status.
    1. From Setup in Salesforce Classic, enter Presence in the Quick Find box, select **Presence Statuses**, then click **New**.
    2. Enter Label and Developer Name as Available.
    3. For Status Options, select **Online**.
    4. Move Messaging from Available Channels to Selected Channels.
    5. Click **Save**.
5. Create a Presence Status permission set.
    1. From Setup in Salesforce Classic, enter Permission in the Quick Find box, select **Permission Sets**, then click **New**.
    2. For Label and API Name, enter MIAWPermSet.
    3. For Description, enter This permission set grants access to messaging and the Available Messaging Status.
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
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e630">Resource Type</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e630">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e639">API Name</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e639">recordId</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e648">Description</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e648">The recordId is used to assign a messaging session to an Agent.</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e657">Data Type</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e657">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e666">Available for input</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e666">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e626-option" id="d55953e676">Available for output</th><td style="vertical-align:top;" headers="d55953e626-desc d55953e676">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e688">Resource Type</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e688">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e697">API Name</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e697">input_record</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e706">Description</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e706">Messaging session record assigned to an Agent</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e715">Data Type</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e715">Record, Object: Messaging Session</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e724">Available for input</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e724">Checked</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e684-option" id="d55953e734">Available for output</th><td style="vertical-align:top;" headers="d55953e684-desc d55953e734">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e747">Resource Type</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e747">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e756">API Name</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e756">userId</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e765">Description</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e765">To store the user id of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e774">Data Type</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e774">Text</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e783">Available for input</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e783">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e743-option" id="d55953e793">Available for output</th><td style="vertical-align:top;" headers="d55953e743-desc d55953e793">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e805">Resource Type</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e805">Variable</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e814">API Name</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e814">contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e823">Description</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e823">To store the contact of the current logged in user</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e832">Data Type</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e832">Record, Object: Contact</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e841">Available for input</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e841">Unchecked</td></tr><tr class=""><th style="vertical-align:top;" headers="d55953e801-option" id="d55953e851">Available for output</th><td style="vertical-align:top;" headers="d55953e801-desc d55953e851">Unchecked</td></tr></tbody></table>
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e859-option" id="d55953e863"> Resource Type</th>

            <td style="vertical-align:top;" headers="d55953e859-desc d55953e863">Variable</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e859-option" id="d55953e872">API Name</th>

            <td style="vertical-align:top;" headers="d55953e859-desc d55953e872"> frmUserId</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e859-option" id="d55953e881">Description</th>

            <td style="vertical-align:top;" headers="d55953e859-desc d55953e881">Formula to extract user id</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e859-option" id="d55953e890">Data Type</th>

            <td style="vertical-align:top;" headers="d55953e859-desc d55953e890">Text</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e859-option" id="d55953e899">Formula</th>

            <td style="vertical-align:top;" headers="d55953e859-desc d55953e899">
              <p>RIGHT({!input_record.MessagingEndUser.MessagingPlatformKey},
                LEN({!input_record.MessagingEndUser.MessagingPlatformKey}) - FIND("uid:",
                {!input_record.MessagingEndUser.MessagingPlatformKey}) - 3)</p>
            </td>

          </tr>
        </tbody></table>
8. Add elements to the flow for routing to agent.
    1. In the flow setup from the previous step, click the plus icon and add elements as follows, before you save and activate your flow.
        
        Make sure to keep your flow label as Route to Agent.<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e928-option" id="d55953e932"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e928-desc d55953e932">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e928-option" id="d55953e941">Label</th>

            <td style="vertical-align:top;" headers="d55953e928-desc d55953e941">Load MU</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e928-option" id="d55953e950">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e928-desc d55953e950">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_t13_ljl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_t13_ljl_njc">
                <li>Salesforce Object: MessagingEndUser</li>

                <li>Filter: Messaging User ID Equals input_record.MessagingEndUserId</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e967-option" id="d55953e971"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e967-desc d55953e971">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e967-option" id="d55953e980">Label</th>

            <td style="vertical-align:top;" headers="d55953e967-desc d55953e980">Is there a contact on MEU?</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e967-option" id="d55953e989">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e967-desc d55953e989">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_yrp_ljl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_yrp_ljl_njc">
                <li>Outcome "Yes" (Do Nothing): input_record.MessagingEndUser.ContactId Is Null
                  False.</li>

                <li>Default Outcome: Proceed with below</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1006-option" id="d55953e1010"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1006-desc d55953e1010">Assignment <p>Add it at the start of Default Outcome branch of Is there a
                contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1006-option" id="d55953e1021">Label</th>

            <td style="vertical-align:top;" headers="d55953e1006-desc d55953e1021">Set userId</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1006-option" id="d55953e1030">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1006-desc d55953e1030">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_h5v_ljl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_h5v_ljl_njc">
                <li>Action: Set userId Equals frmUserId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1045-option" id="d55953e1049"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1045-desc d55953e1049">Decision</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1045-option" id="d55953e1058">Label</th>

            <td style="vertical-align:top;" headers="d55953e1045-desc d55953e1058">Is there a user id</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1045-option" id="d55953e1067">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1045-desc d55953e1067">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_gbc_mjl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_gbc_mjl_njc">
                <li>Outcome "Yes_User": userId Is Null False. </li>

                <li>Default outcome: Do nothing</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1084-option" id="d55953e1088"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1084-desc d55953e1088">Get Records <p>Add it at the start of the Yes_User branch of Is there a user
                id</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1084-option" id="d55953e1099">Label</th>

            <td style="vertical-align:top;" headers="d55953e1084-desc d55953e1099">Get User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1084-option" id="d55953e1108">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1084-desc d55953e1108">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_ipj_mjl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_ipj_mjl_njc">
                <li>Object: User</li>

                <li>Filter: Id Equals userId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1125-option" id="d55953e1129"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1125-desc d55953e1129">Get Records</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1125-option" id="d55953e1138">Label</th>

            <td style="vertical-align:top;" headers="d55953e1125-desc d55953e1138">Get Contact for User</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1125-option" id="d55953e1147">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1125-desc d55953e1147">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_ttn_mjl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_ttn_mjl_njc">
                <li>Salesforce Object: Contact</li>

                <li>Filter: Contact Id Equals Get_User.ContactId</li>

                <li>Store: Id, Name, AccountId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1167-option" id="d55953e1171"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1167-desc d55953e1171">Assignment</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1167-option" id="d55953e1180">Label</th>

            <td style="vertical-align:top;" headers="d55953e1167-desc d55953e1180">Assign User Contact to MEW</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1167-option" id="d55953e1189">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1167-desc d55953e1189">
              <p>Actions:</p>
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_vzr_mjl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_vzr_mjl_njc">
                <li>Load_MU.ContactId = contact.Id</li>

                <li>Load_MU.Name = contact.Name</li>

                <li>Load_MU.AccountId = contact.AccountId.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1212-option" id="d55953e1216"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1212-desc d55953e1216"> Update Records <p>Add it to the end of Yes_User branch of Is there a user id
                and to the end of Default Outcome branch of Is there a contact on MEU?</p>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1212-option" id="d55953e1227">Label</th>

            <td style="vertical-align:top;" headers="d55953e1212-desc d55953e1227">Update MEU Info</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1212-option" id="d55953e1236">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1212-desc d55953e1236">
              <p>Action: </p>
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_wgy_mjl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_wgy_mjl_njc">
                <li>Select : Use the IDs and all field values from a record or record collection </li>

                <li>Record or Record Collection: Load_MU.</li>

              </ul>

            </td>

          </tr>
        </tbody></table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d55953e1256-option" id="d55953e1260"> Element Type</th>

            <td style="vertical-align:top;" headers="d55953e1256-desc d55953e1260">Route Work</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1256-option" id="d55953e1269">Label</th>

            <td style="vertical-align:top;" headers="d55953e1256-desc d55953e1269">Route to Auto Agent</td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d55953e1256-option" id="d55953e1278">Configuration Details</th>

            <td style="vertical-align:top;" headers="d55953e1256-desc d55953e1278">
              <a name="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_zxd_njl_njc"><!-- --></a>
              <ul id="mfg_genai_warranty_claims_mgmt_for_partners_create_agent_asa_setup__ul_zxd_njl_njc">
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
    1. In the Setup Quick Find, search for Messaging, and select **Messaging Settings**.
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